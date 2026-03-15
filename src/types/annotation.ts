import type { HighlightColor } from './document'

export type Annotation = {
  id: string
  lineNumber: number
  note: string
  color: HighlightColor
  createdAt: number
}
