import OpenAI from 'openai'

export const CHAT_MODEL = 'gpt-5.4-mini'

let client

export function getOpenAIClient() {
  return client ??= new OpenAI()
}
