import { PanelGroup, Panel, PanelResizeHandle } from 'react-resizable-panels'
import { LeftPanel } from '../left/LeftPanel'
import { CenterPanel } from '../center/CenterPanel'
import { RightPanel } from '../right/RightPanel'
import { useDocumentStore } from '../../store'

export function RootLayout() {
  const isLeftCollapsed = useDocumentStore((s) => s.isCollapsed)

  return (
    <PanelGroup direction="horizontal" className="h-full">
      <Panel
        id="left"
        defaultSize={isLeftCollapsed ? 0 : 28}
        minSize={0}
        maxSize={45}
        collapsible
        collapsedSize={0}
        className="min-w-0"
      >
        <LeftPanel />
      </Panel>

      <PanelResizeHandle className="w-1 bg-gray-200 dark:bg-gray-700 hover:bg-blue-400 dark:hover:bg-blue-600 transition-colors cursor-col-resize" />

      <Panel id="center" defaultSize={44} minSize={30} className="min-w-0">
        <CenterPanel />
      </Panel>

      <PanelResizeHandle className="w-1 bg-gray-200 dark:bg-gray-700 hover:bg-blue-400 dark:hover:bg-blue-600 transition-colors cursor-col-resize" />

      <Panel
        id="right"
        defaultSize={28}
        minSize={0}
        maxSize={40}
        collapsible
        collapsedSize={0}
        className="min-w-0"
      >
        <RightPanel />
      </Panel>
    </PanelGroup>
  )
}
