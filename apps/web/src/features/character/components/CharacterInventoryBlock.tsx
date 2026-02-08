import { InventoryItemBlock } from './InventoryItemBlock'
import type { Item } from '@/types/character'

interface CharacterInventoryBlockProps {
  inventory: Item[]
}

export function CharacterInventoryBlock({ inventory }: CharacterInventoryBlockProps) {
  if (inventory.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-8">
        No items
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {inventory.map((item) => (
        <InventoryItemBlock key={item.id} item={item} />
      ))}
    </div>
  )
}
