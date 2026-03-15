import { useEditorStore } from '../../store'
import { CitationChip } from './CitationChip'
import type { EditorBlock as EditorBlockType } from '../../types'

interface Props {
  block: EditorBlockType
  index: number
  total: number
}

export function EditorBlock({ block, index, total }: Props) {
  const updateBlock = useEditorStore((s) => s.updateBlock)
  const setActiveBlock = useEditorStore((s) => s.setActiveBlock)
  const moveBlock = useEditorStore((s) => s.moveBlock)
  const removeCitation = useEditorStore((s) => s.removeCitation)
  const activeBlockId = useEditorStore((s) => s.activeBlockId)
  const isActive = activeBlockId === block.id

  return (
    <div
      className={`border rounded-lg transition-all ${
        isActive
          ? 'border-blue-400 dark:border-blue-500 shadow-sm'
          : 'border-gray-200 dark:border-gray-700'
      }`}
    >
      {/* Block header */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-gray-50 dark:bg-gray-800 rounded-t-lg border-b border-gray-200 dark:border-gray-700">
        <span className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wide">
          {block.label}
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => moveBlock(block.id, 'up')}
            disabled={index === 0}
            className="disabled:opacity-30 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 px-1"
            title="Subir"
          >
            ↑
          </button>
          <button
            onClick={() => moveBlock(block.id, 'down')}
            disabled={index === total - 1}
            className="disabled:opacity-30 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 px-1"
            title="Bajar"
          >
            ↓
          </button>
        </div>
      </div>

      {/* Citations */}
      {block.citations.length > 0 && (
        <div className="flex flex-wrap gap-1 px-3 pt-2">
          {block.citations.map((f) => (
            <CitationChip
              key={f.id}
              fragment={f}
              onRemove={(id) => removeCitation(block.id, id)}
            />
          ))}
        </div>
      )}

      {/* Textarea */}
      <textarea
        value={block.content}
        onChange={(e) => updateBlock(block.id, e.target.value)}
        onFocus={() => setActiveBlock(block.id)}
        placeholder={`Escribe aquí el apartado de ${block.label.toLowerCase()}…`}
        rows={4}
        className="w-full resize-none p-3 text-[15px] leading-7 text-gray-800 dark:text-gray-200 bg-transparent focus:outline-none placeholder-gray-300 dark:placeholder-gray-600 rounded-b-lg"
        spellCheck
      />
    </div>
  )
}
