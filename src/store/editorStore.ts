import { create } from 'zustand'
import type { EditorMode, EditorBlock, StructuredBlockId, Fragment } from '../types'
import { STRUCTURED_BLOCKS } from '../utils/constants'
import { countWords } from '../utils/textUtils'

interface EditorStore {
  mode: EditorMode
  freeText: string
  blocks: EditorBlock[]
  activeBlockId: StructuredBlockId | null
  wordCountTarget: number | null

  setMode: (mode: EditorMode) => void
  setFreeText: (text: string) => void
  updateBlock: (id: StructuredBlockId, content: string) => void
  setActiveBlock: (id: StructuredBlockId | null) => void
  insertCitation: (blockId: StructuredBlockId | null, fragment: Fragment) => void
  removeCitation: (blockId: StructuredBlockId | null, fragmentId: string) => void
  moveBlock: (id: StructuredBlockId, direction: 'up' | 'down') => void
  setWordCountTarget: (n: number | null) => void
  getTotalWordCount: () => number
  getFullText: () => string
}

const initialBlocks: EditorBlock[] = STRUCTURED_BLOCKS.map((b) => ({
  ...b,
  content: '',
  citations: [],
}))

export const useEditorStore = create<EditorStore>((set, get) => ({
  mode: 'free',
  freeText: '',
  blocks: initialBlocks,
  activeBlockId: null,
  wordCountTarget: null,

  setMode: (mode) => set({ mode }),
  setFreeText: (freeText) => set({ freeText }),

  updateBlock: (id, content) =>
    set((s) => ({
      blocks: s.blocks.map((b) => (b.id === id ? { ...b, content } : b)),
    })),

  setActiveBlock: (activeBlockId) => set({ activeBlockId }),

  insertCitation: (blockId, fragment) => {
    if (!blockId) {
      // free mode: append as text marker
      set((s) => ({
        freeText: s.freeText + `\n[L${fragment.startLine}-${fragment.endLine}] "${fragment.text}"`,
      }))
      return
    }
    set((s) => ({
      blocks: s.blocks.map((b) =>
        b.id === blockId
          ? { ...b, citations: [...b.citations.filter((c) => c.id !== fragment.id), fragment] }
          : b
      ),
    }))
  },

  removeCitation: (blockId, fragmentId) => {
    if (!blockId) return
    set((s) => ({
      blocks: s.blocks.map((b) =>
        b.id === blockId
          ? { ...b, citations: b.citations.filter((c) => c.id !== fragmentId) }
          : b
      ),
    }))
  },

  moveBlock: (id, direction) => {
    set((s) => {
      const idx = s.blocks.findIndex((b) => b.id === id)
      if (idx === -1) return {}
      const newBlocks = [...s.blocks]
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1
      if (targetIdx < 0 || targetIdx >= newBlocks.length) return {}
      ;[newBlocks[idx], newBlocks[targetIdx]] = [newBlocks[targetIdx], newBlocks[idx]]
      return { blocks: newBlocks }
    })
  },

  setWordCountTarget: (wordCountTarget) => set({ wordCountTarget }),

  getTotalWordCount: () => {
    const s = get()
    if (s.mode === 'free') return countWords(s.freeText)
    return s.blocks.reduce((acc, b) => acc + countWords(b.content), 0)
  },

  getFullText: () => {
    const s = get()
    if (s.mode === 'free') return s.freeText
    return s.blocks
      .filter((b) => b.content.trim())
      .map((b) => `[${b.label}]\n${b.content}`)
      .join('\n\n')
  },
}))
