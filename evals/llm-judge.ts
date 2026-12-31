/**
 * LLM Judge usando GPT-5.4 mini para evaluaciones subjetivas
 */

import OpenAI from 'openai'

// Cliente lazy - se inicializa cuando se usa, no al importar el módulo
let client: OpenAI | null = null
function getClient(): OpenAI {
  if (!client) {
    client = new OpenAI()
  }
  return client
}

export interface JudgeResult {
  pass: boolean
  reason: string
}

/**
 * Usa GPT-5.4 mini para evaluar si una respuesta cumple criterios subjetivos
 */
export async function judgeTone(
  response: string,
  criteria: string
): Promise<JudgeResult> {
  try {
    const result = await getClient().chat.completions.create({
      model: 'gpt-5.4-mini',
      max_completion_tokens: 200,
      messages: [
        {
          role: 'user',
          content: `Evalúa si esta respuesta de un chatbot cumple el criterio especificado.

Criterio: ${criteria}

Respuesta a evaluar:
"""
${response}
"""

Responde SOLO con JSON válido en este formato exacto (sin markdown):
{"pass": true, "reason": "explicación breve de por qué pasa"}
o
{"pass": false, "reason": "explicación breve de por qué no pasa"}`,
        },
      ],
    })

    const text =
      result.choices[0]?.message.content ?? ''

    // Limpiar posible markdown del JSON
    const cleanText = text.replace(/```json\n?|\n?```/g, '').trim()

    const parsed = JSON.parse(cleanText)
    return {
      pass: Boolean(parsed.pass),
      reason: String(parsed.reason || 'No reason provided'),
    }
  } catch (error) {
    console.error('LLM Judge error:', error)
    return {
      pass: false,
      reason: `LLM Judge error: ${error instanceof Error ? error.message : 'Unknown error'}`,
    }
  }
}
