import type { StructuredBlockId } from '../types'

export const STRUCTURED_BLOCKS: { id: StructuredBlockId; label: string }[] = [
  { id: 'introduccion', label: 'Introducción' },
  { id: 'tema', label: 'Tema' },
  { id: 'estructura', label: 'Estructura' },
  { id: 'analisis', label: 'Análisis' },
  { id: 'conclusion', label: 'Conclusión' },
]

export const HIGHLIGHT_COLORS = {
  yellow: { bg: 'bg-yellow-200 dark:bg-yellow-900/50', label: 'Amarillo', ring: 'ring-yellow-400' },
  green: { bg: 'bg-green-200 dark:bg-green-900/50', label: 'Verde', ring: 'ring-green-400' },
  blue: { bg: 'bg-blue-200 dark:bg-blue-900/50', label: 'Azul', ring: 'ring-blue-400' },
  pink: { bg: 'bg-pink-200 dark:bg-pink-900/50', label: 'Rosa', ring: 'ring-pink-400' },
} as const

export const METRIC_LABELS = {
  tema: 'Tema',
  estructura: 'Estructura',
  evidencias: 'Evidencias',
  conclusion: 'Conclusión',
}

// Sugerencias fijas por bloque (no requieren IA)
export const SUGERENCIAS_BY_BLOCK: Record<StructuredBlockId | 'default', string[]> = {
  introduccion: [
    'Sitúa el texto brevemente: género, autor si procede, contexto.',
    'No avances el análisis aquí; la introducción prepara, no desarrolla.',
    'Una o dos frases bastan para situar al lector.',
  ],
  tema: [
    'El tema es una abstracción, no un resumen de la acción.',
    'Formula el tema como sintagma nominal: "la soledad del exiliado", no "el protagonista está solo".',
    'Evita el verbo: el tema no narra, conceptualiza.',
  ],
  estructura: [
    'Distingue partes según el contenido o la intención del autor.',
    'Pon límites claros: "del verso 1 al 8" o "primer párrafo".',
    'Explica el por qué de cada corte, no solo el qué.',
  ],
  analisis: [
    'Cita siempre que menciones un recurso: di dónde está y qué efecto produce.',
    'No acumules recursos: analiza cada uno con profundidad.',
    'Conecta los recursos con el tema: ¿cómo refuerzan o matizan la idea central?',
  ],
  conclusion: [
    'La conclusión no repite; sintetiza e interpreta.',
    'Puedes abrir a un contexto más amplio: época, corriente, influencia.',
    'Una buena conclusión deja la sensación de haber comprendido algo nuevo.',
  ],
  default: [
    'Apoya cada observación con una cita directa del texto.',
    'Usa conectores para dar cohesión: "además", "sin embargo", "en consecuencia".',
    'Revisa que cada párrafo tenga una idea central clara.',
    'Evita el resumen puro: busca siempre la interpretación.',
  ],
}

export const OLLAMA_BASE_URL = 'http://localhost:11434'
