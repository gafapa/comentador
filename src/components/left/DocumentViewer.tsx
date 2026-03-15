import { useRef, useCallback } from 'react'
import { useDocumentStore, useUIStore } from '../../store'
import { SelectionToolbar } from './SelectionToolbar'
import { HIGHLIGHT_COLORS } from '../../utils/constants'
import type { HighlightColor } from '../../types'

export function DocumentViewer() {
  const document = useDocumentStore((s) => s.document)!
  const annotations = useDocumentStore((s) => s.annotations)
  const setSelectionRange = useUIStore((s) => s.setSelectionRange)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMouseUp = useCallback(() => {
    const sel = window.getSelection()
    if (!sel || sel.isCollapsed || !sel.toString().trim()) return

    const text = sel.toString().trim()
    const range = sel.getRangeAt(0)
    const rect = range.getBoundingClientRect()

    // Determine which lines are selected by walking up from start/end nodes
    const findLineNumber = (node: Node): number => {
      let el: HTMLElement | null = node.nodeType === Node.TEXT_NODE
        ? node.parentElement
        : node as HTMLElement
      while (el) {
        const ln = el.getAttribute?.('data-line')
        if (ln) return parseInt(ln, 10)
        el = el.parentElement
      }
      return 1
    }

    const startLine = findLineNumber(range.startContainer)
    const endLine = findLineNumber(range.endContainer)

    setSelectionRange({
      startLine: Math.min(startLine, endLine),
      endLine: Math.max(startLine, endLine),
      text,
      anchorX: rect.left + rect.width / 2,
      anchorY: rect.top,
    })
  }, [setSelectionRange])

  const highlightClass = (color: HighlightColor): string => {
    if (!color) return ''
    return HIGHLIGHT_COLORS[color as keyof typeof HIGHLIGHT_COLORS].bg
  }

  return (
    <>
      <SelectionToolbar />
      <div
        ref={containerRef}
        onMouseUp={handleMouseUp}
        className="h-full overflow-y-auto font-mono text-sm select-text"
      >
        {document.lines.map((line) => {
          const lineAnnotations = line.annotationIds
            .map((id) => annotations[id])
            .filter(Boolean)

          return (
            <div
              key={line.lineNumber}
              data-line={line.lineNumber}
              className={`flex group px-2 py-0.5 ${highlightClass(line.highlightColor)} hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors`}
            >
              <span className="select-none w-10 shrink-0 text-right pr-3 text-gray-400 dark:text-gray-600 text-xs leading-6">
                {line.lineNumber}
              </span>
              <span className="flex-1 leading-6 text-gray-800 dark:text-gray-200 whitespace-pre-wrap break-words">
                {line.text || ' '}
              </span>
              {lineAnnotations.length > 0 && (
                <span className="ml-2 shrink-0 text-xs text-amber-600 dark:text-amber-400 leading-6 cursor-help" title={lineAnnotations.map((a) => a.note).join('\n')}>
                  ✎
                </span>
              )}
            </div>
          )
        })}
      </div>
    </>
  )
}
