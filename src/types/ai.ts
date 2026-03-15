import type { EditorMode, StructuredBlockId } from './editor'

export type OllamaModel = {
  name: string
  size: number
  modified_at: string
}

export type ChatMessage = {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: number
  isStreaming?: boolean
}

export type MetricId = 'tema' | 'estructura' | 'evidencias' | 'conclusion'

export type Metric = {
  id: MetricId
  label: string
  score: number
  feedback: string
  lastUpdated: number
}

export type AhoraHint = {
  id: string
  text: string
  priority: 'high' | 'medium' | 'low'
}

export type AIStatus = 'idle' | 'loading' | 'streaming' | 'error'

export type AIContext = {
  sourceText: string
  currentWriting: string
  activeBlock: StructuredBlockId | null
  mode: EditorMode
}
