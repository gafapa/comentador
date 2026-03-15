export function countWords(text: string): number {
  return text.trim() === '' ? 0 : text.trim().split(/\s+/).length
}

export function textToLines(text: string) {
  return text.split('\n').map((line, i) => ({
    lineNumber: i + 1,
    text: line,
    annotationIds: [] as string[],
    highlightColor: null as null,
  }))
}

export function truncate(text: string, maxChars: number): string {
  if (text.length <= maxChars) return text
  return text.slice(0, maxChars) + '…'
}

export function generateId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}
