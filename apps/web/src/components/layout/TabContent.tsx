import { useUIStore } from '@/stores/uiStore'
import { AdventureTab } from '@/features/game/AdventureTab'
import { CharacterTab } from '@/features/character/CharacterTab'
import { DatabaseTab } from '@/features/database/DatabaseTab'

export function TabContent() {
  const { activeTab } = useUIStore()

  return (
    <main className="flex-1 overflow-hidden">
      {activeTab === 'adventure' && <AdventureTab />}
      {activeTab === 'character' && <CharacterTab />}
      {activeTab === 'database' && <DatabaseTab />}
    </main>
  )
}
