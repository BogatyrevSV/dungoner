import { User } from 'lucide-react'
import type { Character } from '@/types'

interface CharacterInfoBlockProps {
  character: Character
}

export function CharacterInfoBlock({ character }: CharacterInfoBlockProps) {
  return (
    <div className="flex gap-4 p-4 rounded-lg bg-card border border-border">
      <div className="flex-shrink-0 w-20 h-20 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
        {character.avatarUrl ? (
          <img
            src={character.avatarUrl}
            alt={character.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <User size={36} className="text-muted-foreground" />
        )}
      </div>

      <div className="flex flex-col gap-1 min-w-0">
        <h2 className="text-lg font-bold text-foreground truncate">
          {character.name}
        </h2>
        {character.info?.map((field) => (
          <div key={field.id} className="flex gap-2 text-sm">
            <span className="text-muted-foreground">{field.label}:</span>
            <span className="text-foreground font-medium">{field.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
