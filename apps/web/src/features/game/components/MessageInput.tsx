import { useState, useCallback } from 'react'
import { Send } from 'lucide-react'
import { useGameStore } from '@/stores'
import { cn } from '@/lib/utils'

export function MessageInput() {
  const [input, setInput] = useState('')
  const { addMessage, characters } = useGameStore()

  const playerCharacter = characters.find((c) => c.isPlayer)

  const handleSubmit = useCallback(() => {
    const trimmedInput = input.trim()
    if (!trimmedInput || !playerCharacter) return

    addMessage({
      id: crypto.randomUUID(),
      senderId: playerCharacter.id,
      senderName: playerCharacter.name,
      senderType: 'player',
      content: trimmedInput,
      timestamp: Date.now(),
    })

    setInput('')
  }, [input, addMessage, playerCharacter])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <div className="p-3 bg-secondary border-t border-border">
      <div className="flex gap-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe your action..."
          rows={1}
          className={cn(
            'flex-1 px-4 py-2 text-sm rounded-lg resize-none',
            'bg-muted text-foreground placeholder:text-muted-foreground',
            'border border-border focus:border-primary focus:outline-none',
            'transition-colors'
          )}
        />
        <button
          onClick={handleSubmit}
          disabled={!input.trim()}
          className={cn(
            'px-4 py-2 rounded-lg transition-colors',
            'bg-primary text-primary-foreground',
            'hover:bg-primary/90',
            'disabled:opacity-50 disabled:cursor-not-allowed'
          )}
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  )
}
