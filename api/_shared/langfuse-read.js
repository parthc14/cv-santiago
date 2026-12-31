// Adapt observations-first Langfuse Cloud responses for the existing dashboard.
export function traceReader(request) {
  async function pages(endpoint, params, enough) {
    const query = new URLSearchParams({ ...params, limit: '100' })
    const rows = []
    let cursor
    do {
      const page = await request(endpoint + '?' + query)
      rows.push(...page.data)
      const next = page.meta?.cursor ?? page.meta?.nextCursor
      if (!next || next === cursor || enough?.(rows)) break
      cursor = next
      query.set('cursor', cursor)
    } while (true)
    return rows
  }

  function observations({ traceId, fromTimestamp, io = true }, enough) {
    return pages(
      'v2/observations',
      {
        ...(traceId ? { traceId } : {}),
        fields: 'core,basic,usage,metadata,trace_context' + (io ? ',io' : ''),
        fromStartTime: fromTimestamp || new Date(Date.now() - 30 * 86400000).toISOString(),
        toStartTime: new Date().toISOString(),
      },
      enough,
    )
  }

  async function fetchTraces({ traceId, fromTimestamp, tags = [], limit = 50, offset = 0 } = {}) {
    const group = (rows) => {
      const traces = new Map()
      for (const row of rows) {
        const t = traces.get(row.traceId) ?? {
          id: row.traceId,
          timestamp: row.startTime,
          name: row.traceName || row.name,
          tags: [],
          metadata: {},
          observations: [],
          totalCost: 0,
          sessionId: row.sessionId,
        }
        t.observations.push({ ...row, usage: row.usageDetails })
        t.tags = [...new Set([...t.tags, ...(row.tags || [])])]
        t.totalCost += Number(row.totalCost || 0)
        if (row.startTime < t.timestamp) t.timestamp = row.startTime
        if (!row.parentObservationId) {
          for (const [key, value] of Object.entries(row.metadata ?? {})) {
            if (Object.hasOwn(t.metadata, key) || key === '__proto__') continue
            let parsed = value
            if (
              typeof value === 'string' &&
              [
                'cost',
                'latencyBreakdown',
                'sources',
                'messageCount',
                'ragUsed',
                'ragDegraded',
                'durationMs',
                'turnCount',
                'userMessageCount',
                'jailbreakDetected',
                'leakDetected',
              ].includes(key)
            ) {
              try {
                parsed = JSON.parse(value)
              } catch {
                /* already a plain string */
              }
            }
            t.metadata[key] = parsed
          }
          t.input ??= row.input
          t.output ??= row.output
          t.projectId ??= row.projectId
          t.sessionId ??= row.sessionId
        }
        traces.set(t.id, t)
      }
      return [...traces.values()]
        .filter((t) => tags.every((tag) => t.tags.includes(tag)))
        .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
    }
    const rows = await observations(
      { traceId, fromTimestamp, io: !!traceId },
      (rows) => !traceId && group(rows).length > offset + limit,
    )
    const all = group(rows)
    return { data: all.slice(offset, offset + limit), meta: { totalItems: all.length } }
  }

  async function fetchScores(params) {
    const rows = await pages('v3/scores', { ...params, fields: 'details,subject' })
    return {
      data: rows.map((s) => ({
        ...s,
        traceId: s.subject?.kind === 'trace' ? s.subject.id : s.subject?.traceId,
      })),
    }
  }
  return {
    fetchTraces,
    fetchScores,
    fetchObservations: async (params) => ({ data: await observations(params) }),
  }
}
