import { createPortal } from 'react-dom'
import { useUIStore, useDocumentStore, useEditorStore } from '../../store'
import type { HighlightColor } from '../../types'
import { HIGHLIGHT_COLORS } from '../../utils/constants'

const COLORS: { color: HighlightColor; ring: string }[] = [
  { color: 'yellow', ring: 'bg-yellow-300 hover:ring-2 ring-yellow-500' },
  { color: 'green', ring: 'bg-green-300 hover:ring-2 ring-green-500' },
  { color: 'blue', ring: 'bg-blue-300 hover:ring-2 ring-blue-500' },
  { color: 'pink', ring: 'bg-pink-300 hover:ring-2 ring-pink-500' },
]

export function SelectionToolbar() {
  const selectionRange = useUIStore((s) => s.selectionRange)
  const clearSelection = useUIStore((s) => s.clearSelection)
  const setLineHighlight = useDocumentStore((s) => s.setLineHighlight)
  const addFragment = useDocumentStore((s) => s.addFragment)
  const insertCitation = useEditorStore((s) => s.insertCitation)
  const activeBlockId = useEditorStore((s) => s.activeBlockId)
  const document = useDocumentStore((s) => s.document)

  if (!selectionRange) return null

  const { startLine, endLine, text, anchorX, anchorY } = selectionRange

  const handleHighlight = (color: HighlightColor) => {
    for (let i = startLine; i <= endLine; i++) {
      setLineHighlight(i, color)
    }
    clearSelection()
  }

  const handleSendToEditor = () => {
    if (!document) return
    const frag = addFragment({
      text,
      startLine,
      endLine,
      sourceDocId: document.id,
    })
    insertCitation(activeBlockId, frag)
    clearSelection()
  }

  const toolbarStyle: React.CSSProperties = {
    position: 'fixed',
    left: Math.max(8, anchorX - 80),
    top: Math.max(8, anchorY - 56),
    zIndex: 9999,
  }

  return createPortal(
    <div
      style={toolbarStyle}
      className="flex items-center gap-1.5 bg-gray-900 dark:bg-gray-700 rounded-lg shadow-xl p-1.5"
    >
      {COLORS.map(({ color, ring }) => (
        <button
          key={color}
          onClick={() => handleHighlight(color)}
          title={HIGHLIGHT_COLORS[color as keyof typeof HIGHLIGHT_COLORS].label}
          className={`w-5 h-5 rounded-full ${ring} transition-all`}
        />
      ))}
      <div className="w-px h-4 bg-gray-600 mx-0.5" />
      <button
        onClick={handleSendToEditor}
        className="text-xs text-white bg-blue-600 hover:bg-blue-700 rounded px-2 py-0.5 font-medium transition-colors whitespace-nowrap"
      >
        → Editor
      </button>
    </div>,
    document.body
  )
}
