import { useDocumentStore } from '../../store'
import { DocumentUploader } from './DocumentUploader'
import { DocumentViewer } from './DocumentViewer'

export function LeftPanel() {
  const document = useDocumentStore((s) => s.document)
  const clearDocument = useDocumentStore((s) => s.clearDocument)
  const isLoading = useDocumentStore((s) => s.isLoading)

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-gray-200 dark:border-gray-700 shrink-0">
        <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          Texto fuente
        </span>
        {document && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 truncate max-w-[100px]" title={document.name}>
              {document.name}
            </span>
            <button
              onClick={clearDocument}
              className="text-gray-400 hover:text-red-500 transition-colors text-xs"
              title="Cerrar documento"
            >
              ✕
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-h-0">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-sm text-gray-400 animate-pulse">Cargando documento…</div>
          </div>
        ) : document ? (
          <DocumentViewer />
        ) : (
          <DocumentUploader />
        )}
      </div>
    </div>
  )
}
