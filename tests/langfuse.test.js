import test from 'node:test'
import assert from 'node:assert/strict'
import { getLangfuse } from '../api/_shared/langfuse.js'

function setup(t, handler) {
  const before = process.env
  process.env = {
    ...before,
    LANGFUSE_PROJECT_ID: '',
    LANGFUSE_PUBLIC_KEY: 'test-key',
    LANGFUSE_SECRET_KEY: 'test-secret',
    LANGFUSE_BASE_URL: 'https://example.invalid/',
  }
  t.after(() => {
    process.env = before
  })
  t.mock.method(globalThis, 'fetch', handler)
  return getLangfuse()
}

test('chat and voice use independent OTLP batches including nested retrieval spans', async (t) => {
  const requests = []
  const lf = setup(t, async (url, init) => {
    requests.push([url, JSON.parse(init.body), init.headers])
    return Response.json({})
  })
  const chat = lf.trace({ name: 'chat', metadata: { lang: 'en' } })
  chat.update({ metadata: { ragUsed: true } })
  const other = getLangfuse()
  const voice = other.trace({ id: 'a'.repeat(32) })
  const rag = voice.span({ name: 'voice-rag' })
  rag.generation({ name: 'embedding' }).end({ usage: { input: 2, output: 0 } })
  rag.end()
  await other.flushAsync()
  await lf.flushAsync()
  lf.score({ traceId: chat.id, name: 'intent_category', value: 'projects' })
  await lf.flushAsync()
  assert.deepEqual(
    requests.map(([url]) => url),
    ['otel/v1/traces', 'otel/v1/traces', 'scores'].map(
      (path) => 'https://example.invalid/api/public/' + path,
    ),
  )
  assert.equal(requests[0][2]['x-langfuse-ingestion-version'], '4')
  assert.match(requests[0][2].Authorization, /^Basic /)
  const spans = (i) => requests[i][1].resourceSpans[0].scopeSpans[0].spans
  const [root, child, gen] = spans(0)
  assert.equal(root.traceId, 'a'.repeat(32))
  assert.equal(child.parentSpanId, root.spanId)
  assert.equal(gen.parentSpanId, child.spanId)
  assert.match(gen.spanId, /^[a-f0-9]{16}$/)
  assert.match(gen.startTimeUnixNano, /^\d{19}$/)
  assert.equal(spans(1).length, 1)
  assert.notEqual(root.traceId, spans(1)[0].traceId)
  assert.equal(requests[2][1].dataType, 'CATEGORICAL')
})

test('an unavailable collector does not fail the chat or retry the removed API', async (t) => {
  const lf = setup(t, async () => new Response('gone', { status: 410 }))
  const warn = t.mock.method(console, 'warn', () => {})
  lf.trace({ name: 'chat' })
  await lf.flushAsync()
  assert.equal(warn.mock.calls.length, 1)
  assert.equal(fetch.mock.calls.length, 1)
  delete process.env.LANGFUSE_SECRET_KEY
  assert.equal(getLangfuse(), null)
})

test('dashboard reconstructs trace groups across cursors and joins score subjects', async (t) => {
  const lf = setup(t, async (url) => {
    const { pathname, searchParams } = new URL(url)
    if (pathname.endsWith('/v3/scores'))
      return Response.json({ data: [{ subject: { kind: 'trace', id: 'a' }, value: 1 }] })
    assert.ok(pathname.endsWith('/v2/observations'))
    assert.ok(searchParams.get('fromStartTime'))
    if (!searchParams.has('cursor'))
      return Response.json({
        data: [{ traceId: 'a', parentObservationId: 'root', totalCost: 2, startTime: '2026-12-20' }],
        meta: { cursor: 'next' },
      })
    return Response.json({
      data: [
        {
          traceId: 'a',
          traceName: 'chat',
          metadata: { cost: '{"total":2}' },
          tags: ['en'],
          startTime: '2026-12-19',
        },
      ],
    })
  })
  const { data } = await lf.fetchTraces({ tags: ['en'] })
  assert.equal(data.length, 1)
  assert.equal(data[0].metadata.cost.total, 2)
  assert.equal(data[0].observations.length, 2)
  assert.equal((await lf.fetchScores({ traceId: 'a' })).data[0].traceId, 'a')
})

test('project credentials use v4 headers and production prompts are cached', async (t) => {
  const requests = []
  setup(t, async (url, init) => {
    requests.push({ url, headers: init.headers })
    return Response.json({ prompt: 'test prompt', version: 1 })
  })
  process.env.LANGFUSE_PROJECT_ID = 'project-1'
  delete process.env.LANGFUSE_PUBLIC_KEY
  const lf = getLangfuse()
  for (let i = 0; i < 2; i++)
    await lf.getPrompt('chatbot-system', undefined, { label: 'production', cacheTtlSeconds: 300 })
  lf.trace({ name: 'chat' })
  await lf.flushAsync()
  assert.equal(requests.length, 2)
  assert.match(requests[0].url, /v2\/prompts\/chatbot-system\?label=production$/)
  assert.equal(requests[1].headers['langfuse-project-id'], 'project-1')
  assert.equal(requests[1].headers.Authorization, 'Bearer test-secret')
  assert.equal(requests[1].headers['x-langfuse-ingestion-version'], '4')
})
