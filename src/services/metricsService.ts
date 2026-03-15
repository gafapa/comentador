import type { Metric, MetricId } from '../types'
import { countWords } from '../utils/textUtils'

const STRUCTURE_CONNECTORS = [
  'en primer lugar', 'en segundo lugar', 'por otro lado', 'además',
  'sin embargo', 'no obstante', 'por tanto', 'en consecuencia',
  'en conclusión', 'finalmente', 'en definitiva', 'en resumen',
  'asimismo', 'por último', 'cabe destacar',
]

const CONCLUSION_CONNECTORS = [
  'en conclusión', 'en definitiva', 'en resumen', 'finalmente',
  'por último', 'para concluir', 'en síntesis',
]

function extractKeyTerms(sourceText: string): string[] {
  const words = sourceText
    .toLowerCase()
    .replace(/[^\wáéíóúüñ\s]/g, '')
    .split(/\s+/)
  const freq: Record<string, number> = {}
  for (const w of words) {
    if (w.length > 4) freq[w] = (freq[w] ?? 0) + 1
  }
  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 30)
    .map(([w]) => w)
}

export function calculateHeuristicMetrics(
  sourceText: string,
  commentText: string,
  citationCount: number
): Record<MetricId, Metric> {
  const commentLower = commentText.toLowerCase()
  const commentWords = countWords(commentText)
  const now = Date.now()

  // Tema: terms from source appear in comment
  const keyTerms = extractKeyTerms(sourceText)
  const matchedTerms = keyTerms.filter((t) => commentLower.includes(t))
  const temaScore = Math.min(100, Math.round((matchedTerms.length / Math.max(keyTerms.length, 1)) * 200))

  // Estructura: connectors detected
  const connectorMatches = STRUCTURE_CONNECTORS.filter((c) => commentLower.includes(c))
  const estructuraScore = Math.min(100, connectorMatches.length * 15 + (commentWords > 100 ? 20 : 0))

  // Evidencias: citations + direct quote patterns
  const quoteMatches = (commentText.match(/«[^»]+»|"[^"]{5,}"|"[^"]{5,}"/g) ?? []).length
  const evidenciasScore = Math.min(100, citationCount * 20 + quoteMatches * 15)

  // Conclusión: last paragraph content
  const paragraphs = commentText.split(/\n\n+/).filter(Boolean)
  const lastPara = paragraphs[paragraphs.length - 1] ?? ''
  const hasConclConnector = CONCLUSION_CONNECTORS.some((c) => lastPara.toLowerCase().includes(c))
  const lastParaWords = countWords(lastPara)
  const conclusionScore = Math.min(
    100,
    (hasConclConnector ? 40 : 0) + Math.min(60, lastParaWords * 2)
  )

  const makeMetric = (id: MetricId, label: string, score: number): Metric => ({
    id,
    label,
    score: commentWords < 20 ? 0 : score,
    feedback: '',
    lastUpdated: now,
  })

  return {
    tema: makeMetric('tema', 'Tema', temaScore),
    estructura: makeMetric('estructura', 'Estructura', estructuraScore),
    evidencias: makeMetric('evidencias', 'Evidencias', evidenciasScore),
    conclusion: makeMetric('conclusion', 'Conclusión', conclusionScore),
  }
}
