import { useState, useEffect } from 'react'
import { useGameStore } from '@/stores/gameStore'

interface CharacterBiographyBlockProps {
  characterId: string
  biography: string
}

export function CharacterBiographyBlock({ characterId, biography }: CharacterBiographyBlockProps) {
  const updateCharacter = useGameStore((s) => s.updateCharacter)
  const [value, setValue] = useState(biography)

  useEffect(() => {
    setValue(biography)
  }, [biography])

  const handleBlur = () => {
    if (value !== biography) {
      updateCharacter(characterId, { biography: value })
    }
  }

  return (
    <textarea
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onBlur={handleBlur}
      placeholder="Write your character's biography..."
      className="w-full h-full min-h-[200px] resize-none bg-card border border-border rounded-lg p-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
    />
  )
}
