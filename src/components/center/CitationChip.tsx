import type { Fragment } from '../../types'

interface Props {
  fragment: Fragment
  onRemove: (id: string) => void
}

export function CitationChip({ fragment, onRemove }: Props) {
  return (
    <div className="inline-flex items-center gap-1 bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-700 rounded px-2 py-0.5 text-xs text-amber-800 dark:text-amber-200 max-w-full">
      <span className="font-mono text-amber-500 dark:text-amber-400 shrink-0">
        L{fragment.startLine}{fragment.startLine !== fragment.endLine ? `–${fragment.endLine}` : ''}
      </span>
      <span className="truncate italic">&ldquo;{fragment.text.slice(0, 60)}{fragment.text.length > 60 ? '…' : ''}&rdquo;</span>
      <button
        onClick={() => onRemove(fragment.id)}
        className="shrink-0 text-amber-400 hover:text-amber-600 dark:hover:text-amber-200 ml-0.5"
      >
        ×
      </button>
    </div>
  )
}
