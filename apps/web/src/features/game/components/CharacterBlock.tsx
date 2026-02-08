import { User, Crown } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Character } from '@/types'
import { StatBlock } from './StatBlock'

interface CharacterBlockProps {
  character: Character
}

export function CharacterBlock({ character }: CharacterBlockProps) {
  return (
    <div
      className={cn(
        'p-3 rounded-lg border transition-colors',
        character.isPlayer
          ? 'bg-primary/10 border-primary/30'
          : 'bg-card border-border'
      )}
    >
      <div className="flex items-center gap-3 mb-3">
        <div
          className={cn(
            'w-10 h-10 rounded-full flex items-center justify-center shrink-0',
            character.isPlayer
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-muted-foreground'
          )}
        >
          {character.avatarUrl ? (
            <img
              src={character.avatarUrl}
              alt={character.name}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <User size={20} />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-semibold text-foreground truncate">
              {character.name}
            </span>
            {character.isPlayer && (
              <Crown size={14} className="text-primary shrink-0" />
            )}
          </div>
          <span className="text-xs text-muted-foreground">
            {character.isPlayer ? 'Player' : 'NPC'}
          </span>
        </div>
      </div>

      <StatBlock stats={character.stats} />
    </div>
  )
}
