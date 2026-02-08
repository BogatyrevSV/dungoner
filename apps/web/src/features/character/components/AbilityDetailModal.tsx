import { Modal } from '@/components/ui/Modal'
import type { Ability } from '@/types/character'

interface AbilityDetailModalProps {
  ability: Ability
  isOpen: boolean
  onClose: () => void
}

const categoryLabels: Record<Ability['category'], string> = {
  spell: 'Spell',
  skill: 'Skill',
  technique: 'Technique',
}

export function AbilityDetailModal({ ability, isOpen, onClose }: AbilityDetailModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={ability.name} size="sm">
      <div className="space-y-3">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span>{categoryLabels[ability.category]}</span>
          {ability.cost && (
            <>
              <span>&middot;</span>
              <span>Cost: <span className="text-foreground font-medium">{ability.cost}</span></span>
            </>
          )}
        </div>
        <p className="text-sm text-foreground leading-relaxed">
          {ability.detailedDescription ?? ability.description}
        </p>
      </div>
    </Modal>
  )
}
