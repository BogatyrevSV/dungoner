import { Swords, Database, User } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useUIStore, type TabId } from '@/stores/uiStore'

interface TabItem {
  id: TabId
  icon: React.ReactNode
  label: string
}

const tabs: TabItem[] = [
  { id: 'adventure', icon: <Swords size={24} />, label: 'Adventure' },
  { id: 'character', icon: <User size={24} />, label: 'Character' },
  { id: 'database', icon: <Database size={24} />, label: 'Database' },
]

export function TabBar() {
  const { activeTab, setActiveTab } = useUIStore()

  return (
    <header className="flex items-center justify-between h-14 px-4 bg-secondary border-b border-border">
      <div className="flex items-center gap-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-lg transition-colors',
              'hover:bg-muted',
              activeTab === tab.id
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground'
            )}
          >
            {tab.icon}
            <span className="text-sm font-medium hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold text-foreground">Dungoner</span>
      </div>
    </header>
  )
}
