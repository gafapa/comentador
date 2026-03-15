import { useEditorStore, useDocumentStore } from '../../store'
import { CitationChip } from './CitationChip'

export function FreeEditor() {
  const freeText = useEditorStore((s) => s.freeText)
  const setFreeText = useEditorStore((s) => s.setFreeText)
  const fragments = useDocumentStore((s) => s.fragments)

  return (
    <div className="flex flex-col h-full">
      {/* Fragments used in free mode */}
      {fragments.length > 0 && (
        <div className="flex flex-wrap gap-1.5 px-4 pt-3 pb-1">
          {fragments.map((f) => (
            <CitationChip key={f.id} fragment={f} onRemove={() => {}} />
          ))}
        </div>
      )}
      <textarea
        value={freeText}
        onChange={(e) => setFreeText(e.target.value)}
        placeholder="Escribe aquí tu comentario de texto…"
        className="flex-1 w-full resize-none p-4 text-[15px] leading-7 text-gray-800 dark:text-gray-200 bg-transparent focus:outline-none placeholder-gray-300 dark:placeholder-gray-600"
        spellCheck
      />
    </div>
  )
}
