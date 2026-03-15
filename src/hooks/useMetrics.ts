import { useEffect, useRef } from 'react'
import { useDocumentStore, useEditorStore, useAIStore } from '../store'
import { calculateHeuristicMetrics } from '../services/metricsService'

export function useMetrics() {
  const getFullText = useEditorStore((s) => s.getFullText)
  const freeText = useEditorStore((s) => s.freeText)
  const blocks = useEditorStore((s) => s.blocks)
  const mode = useEditorStore((s) => s.mode)
  const sourceDoc = useDocumentStore((s) => s.document)
  const fragments = useDocumentStore((s) => s.fragments)
  const updateHeuristicMetrics = useAIStore((s) => s.updateHeuristicMetrics)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      const commentText = getFullText()
      if (!commentText.trim() || !sourceDoc) return
      const metrics = calculateHeuristicMetrics(
        sourceDoc.rawText,
        commentText,
        fragments.length
      )
      updateHeuristicMetrics(metrics)
    }, 1000)
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [freeText, blocks, mode, sourceDoc, fragments, getFullText, updateHeuristicMetrics])
}
