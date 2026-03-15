import type { Fragment } from './document'

export type EditorMode = 'free' | 'structured'

export type StructuredBlockId =
  | 'introduccion'
  | 'tema'
  | 'estructura'
  | 'analisis'
  | 'conclusion'

export type EditorBlock = {
  id: StructuredBlockId
  label: string
  content: string
  citations: Fragment[]
}
