import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { ItemDetailModal } from './ItemDetailModal'
import type { Item } from '@/types/character'

interface InventoryItemBlockProps {
  item: Item
}

export function InventoryItemBlock({ item }: InventoryItemBlockProps) {
  const [isModalOpen, setModalOpen] = useState(false)

  return (
    <>
      <div className="p-4 rounded-lg bg-card border border-border">
        <div className="flex items-center justify-between mb-1">
          <span className="font-semibold text-foreground">{item.name}</span>
          <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
            {item.quantity}
          </span>
        </div>
        <p className="text-sm text-muted-foreground mb-3">{item.description}</p>
        <Button variant="secondary" size="sm" onClick={() => setModalOpen(true)}>
          Details
        </Button>
      </div>

      <ItemDetailModal
        item={item}
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  )
}
