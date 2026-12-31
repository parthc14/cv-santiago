import { traceReader } from './langfuse-read.js'
// OTLP/HTTP JSON for Vercel Edge. Each handler owns its spans and score queue.
// Only the production prompt cache is shared between requests.
const prompts = new Map()
const id = () => crypto.randomUUID().replaceAll('-', '')
const nanos = (ms) => String(ms) + '000000'
const stringValue = (value) => ({ stringValue: typeof value === 'string' ? value : JSON.stringify(value) })

function serialize(span, root, now) {
  const attributes = []
  const add = (key, value) => {
    if (value == null) return
    attributes.push({
      key,
      value:
        Array.isArray(value) && value.every((v) => typeof v === 'string')
          ? { arrayValue: { values: value.map(stringValue) } }
          : stringValue(value),
    })
  }
  add('langfuse.trace.name', root.name)
  add('langfuse.session.id', root.sessionId)
  add(
    'langfuse.trace.tags',
    root.tags?.filter((tag) => typeof tag === 'string'),
  )
  for (const [key, value] of Object.entries(root.metadata)) add('langfuse.trace.metadata.' + key, value)
  for (const [key, value] of Object.entries(span.metadata)) add('langfuse.observation.metadata.' + key, value)
  add('langfuse.observation.type', span.type)
  add('langfuse.observation.model.name', span.model)
  add('langfuse.observation.input', span.input)
  add('langfuse.observation.output', span.output)
  add('langfuse.observation.usage_details', span.usage)
  if (typeof span.metadata.cost === 'number')
    add('langfuse.observation.cost_details', { total: span.metadata.cost })

  return {
    traceId: root.traceId,
    spanId: span.spanId,
    parentSpanId: span.parentSpanId,
    name: span.name,
    kind: 1,
    attributes,
    startTimeUnixNano: nanos(span.start),
    endTimeUnixNano: nanos(Math.max(span.start, span.endTime ?? now)),
    status: { code: span.metadata.error ? 2 : 0 },
  }
}

export function getLangfuse() {
  const { LANGFUSE_SECRET_KEY: secret, LANGFUSE_PROJECT_ID: projectId } = process.env
  const key = projectId || process.env.LANGFUSE_PUBLIC_KEY
  if (!secret || !key) return null
  const base =
    (process.env.LANGFUSE_BASE_URL || 'https://cloud.langfuse.com').replace(/\/+$/, '') + '/api/public/'
  const spans = []
  const scores = []
  let root

  async function request(path, body) {
    const res = await fetch(base + path, {
      method: body ? 'POST' : 'GET',
      headers: {
        ...(projectId
          ? { Authorization: 'Bearer ' + secret, 'langfuse-project-id': projectId }
          : { Authorization: 'Basic ' + btoa(key + ':' + secret) }),
        'Content-Type': 'application/json',
        ...(path === 'otel/v1/traces' ? { 'x-langfuse-ingestion-version': '4' } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(body ? 4000 : 5000),
    })
    if (!res.ok) throw new Error('Langfuse HTTP ' + res.status)
    const text = await res.text()
    const data = text ? JSON.parse(text) : {}
    if (Number(data.partialSuccess?.rejectedSpans)) throw new Error('Langfuse rejected spans')
    return data
  }

  function observe(type, options, parent = root) {
    const span = {
      ...options,
      type,
      start: Date.now(),
      spanId: id().slice(0, 16),
      parentSpanId: parent?.spanId,
      metadata: options.metadata ?? {},
    }
    spans.push(span)
    return span
  }
  function update(span, { metadata, ...fields }) {
    Object.assign(span.metadata, metadata)
    Object.assign(span, fields)
  }
  function child(type, options, parent = root) {
    const span = observe(type, options, parent)
    return {
      span: (opts) => child('span', opts, span),
      generation: (opts) => child('generation', opts, span),
      end(fields = {}) {
        update(span, fields)
        span.endTime = Date.now()
      },
    }
  }

  return {
    trace(options) {
      const traceId = /^[a-f0-9]{32}$/.test(options.id) && !/^0+$/.test(options.id) ? options.id : id()
      root = observe('span', { name: 'voice-session', tags: ['voice'], ...options, traceId })
      return {
        id: traceId,
        update: (fields) => update(root, fields),
        span: (options) => child('span', options),
        generation: (options) => child('generation', options),
      }
    },
    generation: (options) => child('generation', options),
    score(value) {
      scores.push({ ...value, dataType: typeof value.value === 'string' ? 'CATEGORICAL' : 'NUMERIC' })
    },
    async flushAsync() {
      const batch = spans.splice(0)
      const pending = scores.splice(0)
      const errors = []
      if (batch.length) {
        try {
          const now = Date.now()
          await request('otel/v1/traces', {
            resourceSpans: [
              {
                resource: { attributes: [{ key: 'service.name', value: stringValue('portfolio') }] },
                scopeSpans: [
                  { scope: { name: 'portfolio' }, spans: batch.map((s) => serialize(s, root, now)) },
                ],
              },
            ],
          })
        } catch (err) {
          errors.push(err)
        }
      }
      // Bound concurrent requests during batch evaluation.
      while (pending.length) {
        await Promise.all(
          pending.splice(0, 4).map((score) => request('scores', score).catch((err) => errors.push(err))),
        )
      }
      if (errors.length) {
        console.warn('Langfuse export failed', errors.length, errors[0].message)
        if (!root) throw errors[0] // surface failed batch evaluations to the cron job
      }
    },
    async getPrompt(name, version, options) {
      const path =
        'v2/prompts/' +
        encodeURIComponent(name) +
        '?' +
        new URLSearchParams(version == null ? { label: options.label } : { version: String(version) })
      const cached = prompts.get(base + key + path)
      if (cached?.expires > Date.now()) return cached.data
      const data = await request(path)
      if (typeof data.prompt !== 'string') throw new Error('Invalid Langfuse prompt')
      if (options.cacheTtlSeconds)
        prompts.set(base + key + path, { data, expires: Date.now() + options.cacheTtlSeconds * 1000 })
      return data
    },
    ...traceReader(request),
  }
}
