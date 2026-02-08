import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { AbilityDetailModal } from './AbilityDetailModal'
import type { Ability } from '@/types/character'

interface AbilityBlockProps {
  ability: Ability
}

const categoryStyles: Record<Ability['category'], string> = {
  spell: 'bg-purple-500/15 text-purple-400',
  skill: 'bg-emerald-500/15 text-emerald-400',
  technique: 'bg-amber-500/15 text-amber-400',
}

const categoryLabels: Record<Ability['category'], string> = {
  spell: 'Spell',
  skill: 'Skill',
  technique: 'Technique',
}

export function AbilityBlock({ ability }: AbilityBlockProps) {
  const [isModalOpen, setModalOpen] = useState(false)

  return (
    <>
      <div className="p-4 rounded-lg bg-card border border-border">
        <div className="flex items-center justify-between mb-1">
          <span className="font-semibold text-foreground">{ability.name}</span>
          <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full', categoryStyles[ability.category])}>
            {categoryLabels[ability.category]}
          </span>
        </div>
        {ability.cost && (
          <p className="text-xs text-muted-foreground mb-1">Cost: {ability.cost}</p>
        )}
        <p className="text-sm text-muted-foreground mb-3">{ability.description}</p>
        <Button variant="secondary" size="sm" onClick={() => setModalOpen(true)}>
          Details
        </Button>
      </div>

      <AbilityDetailModal
        ability={ability}
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  )
}
