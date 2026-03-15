import { useUIStore } from '../../store'
import { ModelSelector } from './ModelSelector'
import { AhoraTab } from './tabs/AhoraTab'
import { SugerenciasTab } from './tabs/SugerenciasTab'
import { MetricasTab } from './tabs/MetricasTab'
import { PreguntarTab } from './tabs/PreguntarTab'
import type { RightTab } from '../../store'

const TABS: { id: RightTab; label: string }[] = [
  { id: 'ahora', label: 'Ahora' },
  { id: 'sugerencias', label: 'Consejos' },
  { id: 'metricas', label: 'Métricas' },
  { id: 'preguntar', label: 'Preguntar' },
]

export function RightPanel() {
  const activeTab = useUIStore((s) => s.activeRightTab)
  const setActiveTab = useUIStore((s) => s.setActiveRightTab)

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-gray-200 dark:border-gray-700 shrink-0">
        <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          Acompañante
        </span>
      </div>

      {/* Model selector */}
      <ModelSelector />

      {/* Tab bar */}
      <div className="flex border-b border-gray-200 dark:border-gray-700 shrink-0">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 text-xs py-2 font-medium transition-colors border-b-2 ${
              activeTab === tab.id
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex-1 min-h-0 overflow-hidden">
        {activeTab === 'ahora' && <div className="h-full overflow-y-auto"><AhoraTab /></div>}
        {activeTab === 'sugerencias' && <div className="h-full overflow-y-auto"><SugerenciasTab /></div>}
        {activeTab === 'metricas' && <div className="h-full overflow-y-auto"><MetricasTab /></div>}
        {activeTab === 'preguntar' && <div className="h-full flex flex-col"><PreguntarTab /></div>}
      </div>
    </div>
  )
}
