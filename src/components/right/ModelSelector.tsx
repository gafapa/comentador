import { useEffect } from 'react'
import { useAIStore } from '../../store'

export function ModelSelector() {
  const availableModels = useAIStore((s) => s.availableModels)
  const selectedModel = useAIStore((s) => s.selectedModel)
  const setSelectedModel = useAIStore((s) => s.setSelectedModel)
  const fetchModels = useAIStore((s) => s.fetchModels)
  const ollamaConnected = useAIStore((s) => s.ollamaConnected)

  useEffect(() => { fetchModels() }, [fetchModels])

  if (!ollamaConnected) {
    return (
      <div className="px-3 py-2 bg-amber-50 dark:bg-amber-900/20 border-b border-amber-100 dark:border-amber-800">
        <p className="text-xs text-amber-700 dark:text-amber-400">
          Ollama no detectado. Ejecuta <code className="font-mono bg-amber-100 dark:bg-amber-900 px-1 rounded">ollama serve</code>
        </p>
        <button onClick={fetchModels} className="mt-1 text-xs text-amber-600 dark:text-amber-400 underline hover:no-underline">
          Reintentar
        </button>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
      <span className="text-xs text-gray-400 shrink-0">Modelo:</span>
      <select
        value={selectedModel}
        onChange={(e) => setSelectedModel(e.target.value)}
        className="flex-1 text-xs bg-transparent text-gray-700 dark:text-gray-300 focus:outline-none cursor-pointer"
      >
        {availableModels.map((m) => (
          <option key={m.name} value={m.name}>{m.name}</option>
        ))}
      </select>
      <div className="w-2 h-2 rounded-full bg-green-400 shrink-0" title="Ollama conectado" />
    </div>
  )
}
