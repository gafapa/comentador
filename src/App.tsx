import { RootLayout } from './components/layout/RootLayout'
import { useMetrics } from './hooks/useMetrics'
import { useAhoraDebounce } from './hooks/useAhoraDebounce'
import { useUIStore } from './store'

function App() {
  // Global hooks — run always
  useMetrics()
  useAhoraDebounce()

  const darkMode = useUIStore((s) => s.darkMode)
  const toggleDarkMode = useUIStore((s) => s.toggleDarkMode)

  return (
    <div className={`h-full flex flex-col ${darkMode ? 'dark' : ''}`}>
      {/* Top bar */}
      <header className="flex items-center justify-between px-4 py-2 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shrink-0">
        <div className="flex items-center gap-2">
          <span className="font-bold text-gray-800 dark:text-gray-100 text-base tracking-tight">comenta</span>
          <span className="text-xs text-gray-400 dark:text-gray-500">/ espacio de comentario asistido</span>
        </div>
        <button
          onClick={toggleDarkMode}
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors text-sm px-2 py-1 rounded"
          title="Cambiar tema"
        >
          {darkMode ? '☀' : '☾'}
        </button>
      </header>

      {/* Main layout */}
      <main className="flex-1 min-h-0">
        <RootLayout />
      </main>
    </div>
  )
}

export default App
