import { useRef, useState, type DragEvent } from 'react'
import { useDocumentStore } from '../../store'

export function DocumentUploader() {
  const loadDocument = useDocumentStore((s) => s.loadDocument)
  const loadText = useDocumentStore((s) => s.loadText)
  const isLoading = useDocumentStore((s) => s.isLoading)
  const loadError = useDocumentStore((s) => s.loadError)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [pasteMode, setPasteMode] = useState(false)
  const [pasteText, setPasteText] = useState('')

  const handleFile = (file: File) => loadDocument(file)

  const handleDrop = (e: DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const handlePasteSubmit = () => {
    if (pasteText.trim()) {
      loadText(pasteText.trim())
      setPasteText('')
      setPasteMode(false)
    }
  }

  if (pasteMode) {
    return (
      <div className="flex flex-col h-full p-4 gap-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Pegar texto</span>
          <button onClick={() => setPasteMode(false)} className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
            Cancelar
          </button>
        </div>
        <textarea
          autoFocus
          value={pasteText}
          onChange={(e) => setPasteText(e.target.value)}
          placeholder="Pega aquí el texto a comentar..."
          className="flex-1 resize-none rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 p-3 text-sm text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handlePasteSubmit}
          disabled={!pasteText.trim()}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white text-sm font-medium rounded-lg px-4 py-2 transition-colors"
        >
          Cargar texto
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center h-full p-6 gap-4">
      <div
        onDrop={handleDrop}
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onClick={() => fileInputRef.current?.click()}
        className={`w-full flex-1 max-h-56 border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors ${
          dragging
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
            : 'border-gray-300 dark:border-gray-600 hover:border-blue-400 dark:hover:border-blue-500 bg-gray-50 dark:bg-gray-800/50'
        }`}
      >
        <svg className="w-10 h-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
          {isLoading ? 'Cargando...' : 'Arrastra un archivo o haz clic'}
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500">PDF, DOCX o TXT</p>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.docx,.doc,.txt"
          className="hidden"
          onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f) }}
        />
      </div>

      <div className="flex items-center gap-3 w-full">
        <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
        <span className="text-xs text-gray-400">o</span>
        <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
      </div>

      <button
        onClick={() => setPasteMode(true)}
        className="w-full text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium py-2 rounded-lg border border-blue-200 dark:border-blue-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
      >
        Pegar texto directamente
      </button>

      {loadError && (
        <p className="text-xs text-red-500 text-center">{loadError}</p>
      )}
    </div>
  )
}
