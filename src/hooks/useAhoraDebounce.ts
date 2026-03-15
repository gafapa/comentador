import { useEffect, useRef } from 'react'
import { useDocumentStore, useEditorStore, useAIStore } from '../store'
import type { AIContext } from '../types'

export function useAhoraDebounce() {
  const getFullText = useEditorStore((s) => s.getFullText)
  const freeText = useEditorStore((s) => s.freeText)
  const blocks = useEditorStore((s) => s.blocks)
  const mode = useEditorStore((s) => s.mode)
  const activeBlockId = useEditorStore((s) => s.activeBlockId)
  const sourceDoc = useDocumentStore((s) => s.document)
  const analyzeAhora = useAIStore((s) => s.analyzeAhora)
  const ollamaConnected = useAIStore((s) => s.ollamaConnected)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!ollamaConnected) return
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      const currentWriting = getFullText()
      if (currentWriting.trim().length < 50) return
      const ctx: AIContext = {
        sourceText: sourceDoc?.rawText ?? '',
        currentWriting,
        activeBlock: activeBlockId,
        mode,
      }
      analyzeAhora(ctx)
    }, 1500)
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [freeText, blocks, mode, activeBlockId, sourceDoc, ollamaConnected, getFullText, analyzeAhora])
}
