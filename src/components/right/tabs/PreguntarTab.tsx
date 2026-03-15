import { useState, useRef, useEffect } from 'react'
import { useAIStore, useDocumentStore, useEditorStore } from '../../../store'
import type { AIContext } from '../../../types'

export function PreguntarTab() {
  const chatHistory = useAIStore((s) => s.chatHistory)
  const sendChatMessage = useAIStore((s) => s.sendChatMessage)
  const cancelStreaming = useAIStore((s) => s.cancelStreaming)
  const streamingMessageId = useAIStore((s) => s.streamingMessageId)
  const clearChat = useAIStore((s) => s.clearChat)
  const ollamaConnected = useAIStore((s) => s.ollamaConnected)
  const sourceDoc = useDocumentStore((s) => s.document)
  const getFullText = useEditorStore((s) => s.getFullText)
  const mode = useEditorStore((s) => s.mode)
  const activeBlockId = useEditorStore((s) => s.activeBlockId)

  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatHistory])

  const handleSend = () => {
    const msg = input.trim()
    if (!msg || !ollamaConnected) return
    setInput('')
    const ctx: AIContext = {
      sourceText: sourceDoc?.rawText ?? '',
      currentWriting: getFullText(),
      activeBlock: activeBlockId,
      mode,
    }
    sendChatMessage(msg, ctx)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleSend()
  }

  const visibleMessages = chatHistory.filter((m) => m.role !== 'system')

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2 min-h-0">
        {visibleMessages.length === 0 ? (
          <div className="text-center text-sm text-gray-400 py-8">
            <p className="mb-1">Pregúntame lo que necesites.</p>
            <p className="text-xs">Tengo acceso al texto fuente y a tu comentario.</p>
          </div>
        ) : (
          visibleMessages.map((m) => (
            <div
              key={m.id}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-xl px-3 py-2 text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200'
                }`}
              >
                {m.content}
                {m.isStreaming && (
                  <span className="inline-block w-1.5 h-4 bg-current animate-pulse ml-0.5 align-middle" />
                )}
              </div>
            </div>
          ))
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="border-t border-gray-100 dark:border-gray-800 p-2 shrink-0">
        {chatHistory.length > 0 && (
          <div className="flex justify-end mb-1">
            <button onClick={clearChat} className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
              Limpiar chat
            </button>
          </div>
        )}
        <div className="flex gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={ollamaConnected ? 'Escribe tu pregunta… (Ctrl+Enter)' : 'Ollama no conectado'}
            disabled={!ollamaConnected}
            rows={2}
            className="flex-1 resize-none rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:opacity-40 placeholder-gray-400 dark:placeholder-gray-600"
          />
          <button
            onClick={streamingMessageId ? cancelStreaming : handleSend}
            disabled={!ollamaConnected}
            className="self-end px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white text-sm font-medium transition-colors"
          >
            {streamingMessageId ? '■' : '↑'}
          </button>
        </div>
      </div>
    </div>
  )
}
