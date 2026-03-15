export type HighlightColor = 'yellow' | 'green' | 'blue' | 'pink' | null

export type SourceLine = {
  lineNumber: number
  text: string
  annotationIds: string[]
  highlightColor: HighlightColor
}

export type SourceDocument = {
  id: string
  name: string
  rawText: string
  lines: SourceLine[]
  mimeType: 'pdf' | 'docx' | 'text'
}

export type Fragment = {
  id: string
  text: string
  startLine: number
  endLine: number
  sourceDocId: string
  createdAt: number
}
