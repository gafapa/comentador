import { useAIStore } from '../../../store'

const PRIORITY_STYLE = {
  high: 'border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-900/20',
  medium: 'border-l-4 border-amber-400 bg-amber-50 dark:bg-amber-900/20',
  low: 'border-l-4 border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800/50',
}

export function AhoraTab() {
  const hints = useAIStore((s) => s.ahoraHints)
  const status = useAIStore((s) => s.status)
  const ollamaConnected = useAIStore((s) => s.ollamaConnected)

  if (!ollamaConnected) {
    return (
      <div className="p-4 text-xs text-gray-400 text-center">
        Conecta Ollama para recibir orientación en tiempo real.
      </div>
    )
  }

  if (status === 'loading' && hints.length === 0) {
    return (
      <div className="p-4 space-y-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-12 rounded-lg bg-gray-100 dark:bg-gray-800 animate-pulse" />
        ))}
      </div>
    )
  }

  if (hints.length === 0) {
    return (
      <div className="p-4 text-center text-sm text-gray-400">
        <p className="mb-2">Empieza a escribir tu comentario.</p>
        <p className="text-xs">Las indicaciones aparecerán automáticamente.</p>
      </div>
    )
  }

  return (
    <div className="p-3 flex flex-col gap-2">
      {hints.map((hint) => (
        <div key={hint.id} className={`rounded-lg p-3 text-sm text-gray-700 dark:text-gray-200 ${PRIORITY_STYLE[hint.priority]}`}>
          {hint.text}
        </div>
      ))}
      {status === 'loading' && (
        <div className="text-xs text-center text-gray-400 animate-pulse py-1">Actualizando…</div>
      )}
    </div>
  )
}
