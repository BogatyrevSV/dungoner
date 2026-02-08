import { Modal } from '@/components/ui/Modal'
import type { Item } from '@/types/character'

interface ItemDetailModalProps {
  item: Item
  isOpen: boolean
  onClose: () => void
}

export function ItemDetailModal({ item, isOpen, onClose }: ItemDetailModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={item.name} size="sm">
      <div className="space-y-3">
        <div className="text-sm text-muted-foreground">
          Quantity: <span className="text-foreground font-medium">{item.quantity}</span>
        </div>
        <p className="text-sm text-foreground leading-relaxed">
          {item.detailedDescription ?? item.description}
        </p>
      </div>
    </Modal>
  )
}
