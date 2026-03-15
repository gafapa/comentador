import { useEditorStore } from '../../store'
import { EditorBlock } from './EditorBlock'

export function StructuredEditor() {
  const blocks = useEditorStore((s) => s.blocks)

  return (
    <div className="flex flex-col gap-3 p-4 overflow-y-auto h-full">
      {blocks.map((block, i) => (
        <EditorBlock key={block.id} block={block} index={i} total={blocks.length} />
      ))}
    </div>
  )
}
