import assert from 'node:assert/strict'
import test from 'node:test'
import { getOpenAIClient } from '../api/_shared/openai.js'
import { rerankChunks } from '../api/_shared/rag.js'
import { judgeTone } from '../evals/llm-judge.ts'

test('OpenAI reranking and judge use Chat Completions without network access', async t => {
  const previous = process.env.OPENAI_API_KEY
  process.env.OPENAI_API_KEY = 'mock-key'
  t.after(() => {
    if (previous === undefined) delete process.env.OPENAI_API_KEY
    else process.env.OPENAI_API_KEY = previous
  })
  const requests: string[] = []
  t.mock.method(globalThis, 'fetch', async (url: string, init: RequestInit) => {
    requests.push(String(url))
    const body = JSON.parse(String(init.body))
    assert.equal(body.model, 'gpt-5.4-mini')
    assert.ok(body.max_completion_tokens > 0)
    assert.ok(!('max_tokens' in body))
    const content = requests.length === 1 ? '3,2,1,0' : '{"pass":true,"reason":"clear"}'
    return Response.json({ choices: [{ message: { content } }] })
  })
  const chunks = ['a','b','c','d'].map(content => ({ content, metadata: {} }))
  const ranked = await rerankChunks('example', chunks, getOpenAIClient())
  assert.deepEqual(ranked.rerankedOrder, [3,2,1,0])
  assert.deepEqual(await judgeTone('Hello', 'friendly'), { pass: true, reason: 'clear' })
  assert.deepEqual(requests, Array(2).fill('https://api.openai.com/v1/chat/completions'))
})
