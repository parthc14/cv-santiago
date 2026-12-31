import { getLangfuse } from '../../_shared/langfuse.js'
import { validateOpsAuth, langfuseBaseUrl } from '../../_shared/ops-auth.js'

export const config = { runtime: 'edge' }

export default async function handler(req) {
  const auth = validateOpsAuth(req)
  if (!auth.ok) return auth.response

  try {
    // Extract trace ID from URL path: /api/ops/trace/{id}
    const urlPath = new URL(req.url).pathname
    const segments = urlPath.split('/')
    const traceId = segments[segments.length - 1]

    if (!traceId) {
      return json({ error: 'Missing trace ID' }, 400)
    }

    const lf = getLangfuse()
    if (!lf) return json({ error: 'Langfuse not configured' }, 503)

    const base = langfuseBaseUrl()

    const [{ data: [trace] }, {data: rows}] = await Promise.all([
      lf.fetchTraces({traceId}),
      lf.fetchScores({traceId}).catch(()=>({data:[]})),
    ])
    if (!trace) return json({ error:'Trace not found' },404)
    const observations = trace.observations
    const scores = Object.fromEntries(rows.map(s=>[s.name,s.value]))

    // Build Langfuse UI link
    const projectId = trace.projectId || ''
    const langfuseUrl = projectId
      ? `${base}/project/${projectId}/traces/${traceId}`
      : `${base}/trace/${traceId}`

    return json({
      id: trace.id,
      name: trace.name,
      timestamp: trace.timestamp,
      tags: trace.tags || [],
      metadata: trace.metadata,
      input: trace.input,
      output: trace.output,
      observations,
      scores,
      langfuseUrl,
    })
  } catch (err) {
    return json({ error: err.message }, 500)
  }
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}
