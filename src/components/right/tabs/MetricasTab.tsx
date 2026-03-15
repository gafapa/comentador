import { useAIStore, useDocumentStore, useEditorStore } from '../../../store'
import { MetricGauge } from '../MetricGauge'
import type { AIContext, MetricId } from '../../../types'

export function MetricasTab() {
  const metrics = useAIStore((s) => s.metrics)
  const analyzeMetrics = useAIStore((s) => s.analyzeMetrics)
  const status = useAIStore((s) => s.status)
  const ollamaConnected = useAIStore((s) => s.ollamaConnected)
  const sourceDoc = useDocumentStore((s) => s.document)
  const getFullText = useEditorStore((s) => s.getFullText)
  const mode = useEditorStore((s) => s.mode)
  const activeBlockId = useEditorStore((s) => s.activeBlockId)

  const handleAnalyze = () => {
    const ctx: AIContext = {
      sourceText: sourceDoc?.rawText ?? '',
      currentWriting: getFullText(),
      activeBlock: activeBlockId,
      mode,
    }
    analyzeMetrics(ctx)
  }

  const ids: MetricId[] = ['tema', 'estructura', 'evidencias', 'conclusion']

  return (
    <div className="p-3 flex flex-col gap-4">
      <div className="flex flex-col gap-3">
        {ids.map((id) => (
          <MetricGauge key={id} metric={metrics[id]} />
        ))}
      </div>

      <button
        onClick={handleAnalyze}
        disabled={!ollamaConnected || status === 'loading'}
        className="w-full text-sm font-medium py-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white transition-colors"
      >
        {status === 'loading' ? 'Analizando…' : 'Analizar con IA'}
      </button>

      {!ollamaConnected && (
        <p className="text-xs text-gray-400 text-center">
          Las métricas heurísticas se actualizan en tiempo real. El análisis IA requiere Ollama.
        </p>
      )}
    </div>
  )
}
