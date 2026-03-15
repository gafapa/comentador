import { useEditorStore } from '../../../store'
import { SUGERENCIAS_BY_BLOCK } from '../../../utils/constants'

export function SugerenciasTab() {
  const activeBlockId = useEditorStore((s) => s.activeBlockId)
  const mode = useEditorStore((s) => s.mode)

  const key = mode === 'structured' && activeBlockId ? activeBlockId : 'default'
  const sugerencias = SUGERENCIAS_BY_BLOCK[key]
  const label = activeBlockId && mode === 'structured' ? activeBlockId : null

  return (
    <div className="p-3 flex flex-col gap-2">
      {label && (
        <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold px-1">
          Consejos para: {label}
        </p>
      )}
      {sugerencias.map((tip, i) => (
        <div key={i} className="flex gap-2 p-3 rounded-lg bg-gray-50 dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-200">
          <span className="text-blue-400 shrink-0 font-bold">→</span>
          <span>{tip}</span>
        </div>
      ))}
    </div>
  )
}
