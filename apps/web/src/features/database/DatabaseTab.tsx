import { useEffect } from 'react'
import { cn } from '@/lib/utils'
import { useDatabaseStore } from '@/stores/databaseStore'
import { useUIStore, type DatabaseSubTab } from '@/stores/uiStore'
import { DatabaseSelector } from './components/DatabaseSelector'
import { TemplatesSection } from './components/TemplatesSection'
import { EntitiesSection } from './components/EntitiesSection'

interface SubTabItem {
  id: DatabaseSubTab
  label: string
}

const subTabs: SubTabItem[] = [
  { id: 'templates', label: 'Templates' },
  { id: 'entities', label: 'Entities' },
]

export function DatabaseTab() {
  const { selectedDatabaseId, fetchDatabases } = useDatabaseStore()
  const { databaseSubTab, setDatabaseSubTab } = useUIStore()

  useEffect(() => {
    fetchDatabases()
  }, [fetchDatabases])

  return (
    <div className="h-full flex flex-col gap-4 p-4 overflow-hidden">
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-4">Database Management</h1>
        <DatabaseSelector />
      </div>

      {selectedDatabaseId && (
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex items-center gap-1 pb-3">
            {subTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setDatabaseSubTab(tab.id)}
                className={cn(
                  'px-3 py-1.5 text-sm font-medium rounded-md transition-colors',
                  'hover:bg-muted',
                  databaseSubTab === tab.id
                    ? 'bg-muted text-foreground'
                    : 'text-muted-foreground'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-hidden">
            {databaseSubTab === 'templates' && <TemplatesSection />}
            {databaseSubTab === 'entities' && <EntitiesSection />}
          </div>
        </div>
      )}

      {!selectedDatabaseId && (
        <div className="flex-1 flex items-center justify-center text-muted-foreground">
          <p>Select or create a database to get started</p>
        </div>
      )}
    </div>
  )
}
