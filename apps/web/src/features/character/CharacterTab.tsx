import { cn } from '@/lib/utils'
import { useUIStore, type CharacterTabId } from '@/stores/uiStore'
import { useGameStore } from '@/stores/gameStore'
import { CharacterInfoBlock, CharacterStatsBlock, CharacterInventoryBlock, CharacterAbilitiesBlock, CharacterBiographyBlock } from './components'

interface InnerTabItem {
  id: CharacterTabId
  label: string
}

const innerTabs: InnerTabItem[] = [
  { id: 'character', label: 'Character' },
  { id: 'inventory', label: 'Inventory' },
  { id: 'spells', label: 'Spells' },
  { id: 'skills', label: 'Skills' },
  { id: 'techniques', label: 'Techniques' },
  { id: 'biography', label: 'Biography' },
]

export function CharacterTab() {
  const { characterTab, setCharacterTab } = useUIStore()
  const characters = useGameStore((s) => s.characters)
  const player = characters.find((c) => c.isPlayer)

  if (!player) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        No player character found
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-1 px-4 pt-3 pb-1">
        {innerTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setCharacterTab(tab.id)}
            className={cn(
              'px-3 py-1.5 text-sm font-medium rounded-md transition-colors',
              'hover:bg-muted',
              characterTab === tab.id
                ? 'bg-muted text-foreground'
                : 'text-muted-foreground'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {characterTab === 'character' && (
          <>
            <CharacterInfoBlock character={player} />
            <CharacterStatsBlock stats={player.stats} />
          </>
        )}
        {characterTab === 'inventory' && (
          <CharacterInventoryBlock inventory={player.inventory ?? []} />
        )}
        {characterTab === 'spells' && (
          <CharacterAbilitiesBlock
            abilities={(player.abilities ?? []).filter((a) => a.category === 'spell')}
            emptyMessage="No spells learned"
          />
        )}
        {characterTab === 'skills' && (
          <CharacterAbilitiesBlock
            abilities={(player.abilities ?? []).filter((a) => a.category === 'skill')}
            emptyMessage="No skills acquired"
          />
        )}
        {characterTab === 'techniques' && (
          <CharacterAbilitiesBlock
            abilities={(player.abilities ?? []).filter((a) => a.category === 'technique')}
            emptyMessage="No techniques known"
          />
        )}
        {characterTab === 'biography' && (
          <CharacterBiographyBlock characterId={player.id} biography={player.biography ?? ''} />
        )}
      </div>
    </div>
  )
}
