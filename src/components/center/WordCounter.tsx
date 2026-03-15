import { useEditorStore } from '../../store'

export function WordCounter() {
  const getTotalWordCount = useEditorStore((s) => s.getTotalWordCount)
  const target = useEditorStore((s) => s.wordCountTarget)
  const setWordCountTarget = useEditorStore((s) => s.setWordCountTarget)
  const count = getTotalWordCount()
  const pct = target ? Math.min(100, Math.round((count / target) * 100)) : null

  return (
    <div className="flex items-center gap-3 px-4 py-1.5 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
      <span className="text-xs text-gray-500 dark:text-gray-400 font-mono tabular-nums">
        {count} palabras
      </span>
      {pct !== null && (
        <>
          <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
            <div
              className={`h-1.5 rounded-full transition-all ${pct >= 100 ? 'bg-green-500' : 'bg-blue-500'}`}
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="text-xs text-gray-400 tabular-nums">{pct}%</span>
        </>
      )}
      <input
        type="number"
        placeholder="Objetivo"
        min={0}
        value={target ?? ''}
        onChange={(e) => setWordCountTarget(e.target.value ? parseInt(e.target.value) : null)}
        className="w-20 text-xs border border-gray-200 dark:border-gray-700 rounded px-1.5 py-0.5 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-400"
      />
    </div>
  )
}
