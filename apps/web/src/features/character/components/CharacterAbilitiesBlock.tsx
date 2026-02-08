import { AbilityBlock } from './AbilityBlock'
import type { Ability } from '@/types/character'

interface CharacterAbilitiesBlockProps {
  abilities: Ability[]
  emptyMessage?: string
}

export function CharacterAbilitiesBlock({ abilities, emptyMessage = 'No abilities' }: CharacterAbilitiesBlockProps) {
  if (abilities.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-8">
        {emptyMessage}
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {abilities.map((ability) => (
        <AbilityBlock key={ability.id} ability={ability} />
      ))}
    </div>
  )
}
