import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { OllamaModel, ChatMessage, Metric, MetricId, AhoraHint, AIStatus, AIContext } from '../types'
import { fetchOllamaModels, ollamaChat, ollamaChatStream } from '../services/ollamaService'
import { buildAhoraMessages, buildMetricsMessages, buildChatMessages } from '../utils/promptBuilder'
import { generateId } from '../utils/textUtils'
import { METRIC_LABELS } from '../utils/constants'

const defaultMetrics = (): Record<MetricId, Metric> => {
  const ids: MetricId[] = ['tema', 'estructura', 'evidencias', 'conclusion']
  return Object.fromEntries(
    ids.map((id) => [id, { id, label: METRIC_LABELS[id], score: 0, feedback: '', lastUpdated: 0 }])
  ) as Record<MetricId, Metric>
}

interface AIStore {
  availableModels: OllamaModel[]
  selectedModel: string
  ollamaConnected: boolean
  status: AIStatus
  error: string | null

  ahoraHints: AhoraHint[]
  metrics: Record<MetricId, Metric>
  metricsLastAnalyzed: number | null
  chatHistory: ChatMessage[]
  streamingMessageId: string | null

  abortController: AbortController | null

  fetchModels: () => Promise<void>
  setSelectedModel: (name: string) => void
  analyzeAhora: (ctx: AIContext) => Promise<void>
  analyzeMetrics: (ctx: AIContext) => Promise<void>
  updateHeuristicMetrics: (metrics: Record<MetricId, Metric>) => void
  sendChatMessage: (userMessage: string, ctx: AIContext) => Promise<void>
  cancelStreaming: () => void
  clearChat: () => void
}

export const useAIStore = create<AIStore>()(
  persist(
    (set, get) => ({
      availableModels: [],
      selectedModel: '',
      ollamaConnected: false,
      status: 'idle',
      error: null,
      ahoraHints: [],
      metrics: defaultMetrics(),
      metricsLastAnalyzed: null,
      chatHistory: [],
      streamingMessageId: null,
      abortController: null,

      fetchModels: async () => {
        try {
          const models = await fetchOllamaModels()
          const selected = get().selectedModel
          set({
            availableModels: models,
            ollamaConnected: true,
            selectedModel: selected && models.some((m) => m.name === selected)
              ? selected
              : models[0]?.name ?? '',
          })
        } catch {
          set({ ollamaConnected: false, availableModels: [] })
        }
      },

      setSelectedModel: (name) => set({ selectedModel: name }),

      analyzeAhora: async (ctx) => {
        const { selectedModel } = get()
        if (!selectedModel || !ctx.currentWriting || ctx.currentWriting.trim().length < 50) return
        set({ status: 'loading' })
        try {
          const msgs = buildAhoraMessages(ctx)
          const raw = await ollamaChat(
            selectedModel,
            msgs.map((m) => ({ role: m.role, content: m.content }))
          )
          // Parse JSON array from response
          const match = raw.match(/\[[\s\S]*\]/)
          if (match) {
            const parsed: string[] = JSON.parse(match[0])
            const hints: AhoraHint[] = parsed.slice(0, 3).map((text, i) => ({
              id: generateId(),
              text,
              priority: i === 0 ? 'high' : i === 1 ? 'medium' : 'low',
            }))
            set({ ahoraHints: hints, status: 'idle', error: null })
          } else {
            set({ status: 'idle' })
          }
        } catch (err) {
          set({ status: 'error', error: String(err) })
        }
      },

      analyzeMetrics: async (ctx) => {
        const { selectedModel } = get()
        if (!selectedModel) return
        set({ status: 'loading' })
        try {
          const msgs = buildMetricsMessages(ctx)
          const raw = await ollamaChat(
            selectedModel,
            msgs.map((m) => ({ role: m.role, content: m.content }))
          )
          const match = raw.match(/\{[\s\S]*\}/)
          if (match) {
            const parsed = JSON.parse(match[0])
            const now = Date.now()
            set((s) => {
              const metrics = { ...s.metrics }
              const ids: MetricId[] = ['tema', 'estructura', 'evidencias', 'conclusion']
              for (const id of ids) {
                if (parsed[id]) {
                  metrics[id] = {
                    ...metrics[id],
                    score: Math.max(0, Math.min(100, parsed[id].score ?? 0)),
                    feedback: parsed[id].feedback ?? '',
                    lastUpdated: now,
                  }
                }
              }
              return { metrics, metricsLastAnalyzed: now, status: 'idle', error: null }
            })
          } else {
            set({ status: 'idle' })
          }
        } catch (err) {
          set({ status: 'error', error: String(err) })
        }
      },

      updateHeuristicMetrics: (metrics) => {
        set((s) => {
          const merged = { ...s.metrics }
          for (const id of Object.keys(metrics) as MetricId[]) {
            merged[id] = {
              ...merged[id],
              score: metrics[id].score,
              lastUpdated: metrics[id].lastUpdated,
            }
          }
          return { metrics: merged }
        })
      },

      sendChatMessage: async (userMessage, ctx) => {
        const { selectedModel, chatHistory } = get()
        if (!selectedModel) return

        const userMsg: ChatMessage = {
          id: generateId(),
          role: 'user',
          content: userMessage,
          timestamp: Date.now(),
        }
        const assistantId = generateId()
        const assistantMsg: ChatMessage = {
          id: assistantId,
          role: 'assistant',
          content: '',
          timestamp: Date.now(),
          isStreaming: true,
        }

        set((s) => ({
          chatHistory: [...s.chatHistory, userMsg, assistantMsg],
          streamingMessageId: assistantId,
          status: 'streaming',
        }))

        const abortController = new AbortController()
        set({ abortController })

        try {
          const messages = buildChatMessages(ctx, [...chatHistory, userMsg])
          await ollamaChatStream(
            selectedModel,
            messages,
            (token) => {
              set((s) => ({
                chatHistory: s.chatHistory.map((m) =>
                  m.id === assistantId ? { ...m, content: m.content + token } : m
                ),
              }))
            },
            abortController.signal
          )
        } catch (err: unknown) {
          if (err instanceof Error && err.name !== 'AbortError') {
            set({ error: String(err) })
          }
        } finally {
          set((s) => ({
            chatHistory: s.chatHistory.map((m) =>
              m.id === assistantId ? { ...m, isStreaming: false } : m
            ),
            streamingMessageId: null,
            status: 'idle',
            abortController: null,
          }))
        }
      },

      cancelStreaming: () => {
        const { abortController } = get()
        abortController?.abort()
      },

      clearChat: () => set({ chatHistory: [], streamingMessageId: null }),
    }),
    {
      name: 'comenta-ai',
      partialize: (s) => ({ selectedModel: s.selectedModel }),
    }
  )
)
