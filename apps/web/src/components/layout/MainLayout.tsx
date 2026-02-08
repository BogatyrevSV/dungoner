import { TabBar } from './TabBar'
import { TabContent } from './TabContent'

export function MainLayout() {
  return (
    <div className="flex flex-col h-full bg-background">
      <TabBar />
      <TabContent />
    </div>
  )
}
