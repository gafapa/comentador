import { useEditorStore } from '../../store'
import { FreeEditor } from './FreeEditor'
import { StructuredEditor } from './StructuredEditor'
import { WordCounter } from './WordCounter'

export function CenterPanel() {
  const mode = useEditorStore((s) => s.mode)
  const setMode = useEditorStore((s) => s.setMode)

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-950">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200 dark:border-gray-800 shrink-0">
        <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          Mi comentario
        </span>
        <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg p-0.5">
          <button
            onClick={() => setMode('free')}
            className={`text-xs px-3 py-1 rounded-md font-medium transition-colors ${
              mode === 'free'
                ? 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
          >
            Libre
          </button>
          <button
            onClick={() => setMode('structured')}
            className={`text-xs px-3 py-1 rounded-md font-medium transition-colors ${
              mode === 'structured'
                ? 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
          >
            Por apartados
          </button>
        </div>
      </div>

      {/* Word counter */}
      <WordCounter />

      {/* Editor */}
      <div className="flex-1 min-h-0">
        {mode === 'free' ? <FreeEditor /> : <StructuredEditor />}
      </div>
    </div>
  )
}
