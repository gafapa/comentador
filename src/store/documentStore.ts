import { create } from 'zustand'
import type { SourceDocument, SourceLine, Annotation, Fragment, HighlightColor } from '../types'
import { generateId, textToLines } from '../utils/textUtils'
import { extractTextFromPDF } from '../services/pdfService'
import { extractTextFromDocx } from '../services/docxService'

interface DocumentStore {
  document: SourceDocument | null
  annotations: Record<string, Annotation>
  fragments: Fragment[]
  isCollapsed: boolean
  isLoading: boolean
  loadError: string | null

  loadDocument: (file: File) => Promise<void>
  loadText: (text: string, name?: string) => void
  clearDocument: () => void
  addAnnotation: (lineNumber: number, note: string, color: HighlightColor) => void
  updateAnnotation: (id: string, note: string) => void
  removeAnnotation: (id: string) => void
  setLineHighlight: (lineNumber: number, color: HighlightColor) => void
  addFragment: (frag: Omit<Fragment, 'id' | 'createdAt'>) => Fragment
  removeFragment: (id: string) => void
  toggleCollapsed: () => void
}

function buildDocument(text: string, name: string, mimeType: SourceDocument['mimeType']): SourceDocument {
  return {
    id: generateId(),
    name,
    rawText: text,
    lines: textToLines(text) as SourceLine[],
    mimeType,
  }
}

export const useDocumentStore = create<DocumentStore>((set, get) => ({
  document: null,
  annotations: {},
  fragments: [],
  isCollapsed: false,
  isLoading: false,
  loadError: null,

  loadDocument: async (file) => {
    set({ isLoading: true, loadError: null })
    try {
      let text = ''
      let mimeType: SourceDocument['mimeType'] = 'text'
      if (file.name.endsWith('.pdf')) {
        text = await extractTextFromPDF(file)
        mimeType = 'pdf'
      } else if (file.name.endsWith('.docx') || file.name.endsWith('.doc')) {
        text = await extractTextFromDocx(file)
        mimeType = 'docx'
      } else {
        text = await file.text()
      }
      set({ document: buildDocument(text, file.name, mimeType), isLoading: false })
    } catch (err) {
      set({ isLoading: false, loadError: String(err) })
    }
  },

  loadText: (text, name = 'Texto pegado') => {
    set({ document: buildDocument(text, name, 'text'), annotations: {}, fragments: [] })
  },

  clearDocument: () => set({ document: null, annotations: {}, fragments: [] }),

  addAnnotation: (lineNumber, note, color) => {
    const id = generateId()
    const annotation: Annotation = { id, lineNumber, note, color, createdAt: Date.now() }
    set((s) => {
      const newAnnotations = { ...s.annotations, [id]: annotation }
      const doc = s.document
      if (!doc) return { annotations: newAnnotations }
      const lines = doc.lines.map((l) =>
        l.lineNumber === lineNumber
          ? { ...l, annotationIds: [...l.annotationIds, id] }
          : l
      )
      return { annotations: newAnnotations, document: { ...doc, lines } }
    })
  },

  updateAnnotation: (id, note) => {
    set((s) => ({
      annotations: {
        ...s.annotations,
        [id]: { ...s.annotations[id], note },
      },
    }))
  },

  removeAnnotation: (id) => {
    set((s) => {
      const { [id]: removed, ...rest } = s.annotations
      const lineNumber = removed?.lineNumber
      const doc = s.document
      if (!doc || lineNumber == null) return { annotations: rest }
      const lines = doc.lines.map((l) =>
        l.lineNumber === lineNumber
          ? { ...l, annotationIds: l.annotationIds.filter((aid) => aid !== id) }
          : l
      )
      return { annotations: rest, document: { ...doc, lines } }
    })
  },

  setLineHighlight: (lineNumber, color) => {
    set((s) => {
      const doc = s.document
      if (!doc) return {}
      const lines = doc.lines.map((l) =>
        l.lineNumber === lineNumber ? { ...l, highlightColor: color } : l
      )
      return { document: { ...doc, lines } }
    })
  },

  addFragment: (frag) => {
    const newFrag: Fragment = { ...frag, id: generateId(), createdAt: Date.now() }
    set((s) => ({ fragments: [...s.fragments, newFrag] }))
    return newFrag
  },

  removeFragment: (id) => {
    set((s) => ({ fragments: s.fragments.filter((f) => f.id !== id) }))
  },

  toggleCollapsed: () => set((s) => ({ isCollapsed: !s.isCollapsed })),
}))
