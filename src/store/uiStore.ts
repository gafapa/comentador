import { create } from 'zustand'

export type RightTab = 'ahora' | 'sugerencias' | 'metricas' | 'preguntar'

interface SelectionRange {
  startLine: number
  endLine: number
  text: string
  anchorX: number
  anchorY: number
}

interface UIStore {
  activeRightTab: RightTab
  rightPanelCollapsed: boolean
  selectionRange: SelectionRange | null
  darkMode: boolean

  setActiveRightTab: (tab: RightTab) => void
  toggleRightPanel: () => void
  setSelectionRange: (range: SelectionRange | null) => void
  clearSelection: () => void
  toggleDarkMode: () => void
}

export const useUIStore = create<UIStore>((set) => ({
  activeRightTab: 'ahora',
  rightPanelCollapsed: false,
  selectionRange: null,
  darkMode: false,

  setActiveRightTab: (activeRightTab) => set({ activeRightTab }),
  toggleRightPanel: () => set((s) => ({ rightPanelCollapsed: !s.rightPanelCollapsed })),
  setSelectionRange: (selectionRange) => set({ selectionRange }),
  clearSelection: () => set({ selectionRange: null }),
  toggleDarkMode: () => {
    set((s) => {
      const next = !s.darkMode
      document.documentElement.classList.toggle('dark', next)
      return { darkMode: next }
    })
  },
}))
