import type { AIContext, ChatMessage } from '../types'
import { truncate } from './textUtils'

const SYSTEM_BASE = (sourceText: string) => `Eres un tutor de comentario de texto literario. Ayudas a estudiantes a elaborar su propio comentario, sin escribirlo por ellos. Responde siempre en español. Sé conciso y constructivo.

TEXTO FUENTE:
---
${truncate(sourceText, 3000)}
---`

export function buildAhoraMessages(ctx: AIContext): ChatMessage[] {
  const blockInfo = ctx.activeBlock ? `El alumno está escribiendo el apartado: "${ctx.activeBlock}".` : 'El alumno está redactando libremente.'
  const recentText = truncate(ctx.currentWriting, 600)

  return [
    {
      id: 'sys',
      role: 'system',
      content: SYSTEM_BASE(ctx.sourceText),
      timestamp: 0,
    },
    {
      id: 'usr',
      role: 'user',
      content: `${blockInfo}

Lo que ha escrito hasta ahora:
---
${recentText || '(vacío)'}
---

Dame exactamente 3 indicaciones breves y accionables para este momento. Responde SOLO con un array JSON de strings. Ejemplo: ["indicación 1", "indicación 2", "indicación 3"]`,
      timestamp: 0,
    },
  ]
}

export function buildMetricsMessages(ctx: AIContext): ChatMessage[] {
  return [
    {
      id: 'sys',
      role: 'system',
      content: SYSTEM_BASE(ctx.sourceText),
      timestamp: 0,
    },
    {
      id: 'usr',
      role: 'user',
      content: `Analiza el comentario del alumno y puntúa estas cuatro dimensiones de 0 a 100. Para cada una da una frase de feedback.

COMENTARIO:
---
${ctx.currentWriting || '(vacío)'}
---

Responde SOLO con JSON válido con esta estructura exacta:
{
  "tema": { "score": N, "feedback": "..." },
  "estructura": { "score": N, "feedback": "..." },
  "evidencias": { "score": N, "feedback": "..." },
  "conclusion": { "score": N, "feedback": "..." }
}`,
      timestamp: 0,
    },
  ]
}

export function buildChatMessages(
  systemCtx: AIContext,
  history: ChatMessage[]
): Array<{ role: string; content: string }> {
  return [
    { role: 'system', content: SYSTEM_BASE(systemCtx.sourceText) },
    ...history
      .filter((m) => m.role !== 'system')
      .map((m) => ({ role: m.role, content: m.content })),
  ]
}
