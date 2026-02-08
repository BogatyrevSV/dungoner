import { cn } from '@/lib/utils'
import type { Message } from '@/types'
import { User, Sparkles, Users } from 'lucide-react'

interface ChatMessageProps {
  message: Message
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isStoryteller = message.senderType === 'storyteller'
  const isPlayer = message.senderType === 'player'

  const getIcon = () => {
    if (isStoryteller) return <Sparkles size={16} />
    if (isPlayer) return <User size={16} />
    return <Users size={16} />
  }

  return (
    <div
      className={cn(
        'flex gap-3 px-4 py-3',
        isStoryteller && 'bg-accent/10'
      )}
    >
      <div
        className={cn(
          'shrink-0 w-8 h-8 rounded-full flex items-center justify-center',
          isStoryteller && 'bg-accent text-accent-foreground',
          isPlayer && 'bg-primary text-primary-foreground',
          !isStoryteller && !isPlayer && 'bg-muted text-muted-foreground'
        )}
      >
        {getIcon()}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2 mb-1">
          <span
            className={cn(
              'text-sm font-semibold',
              isStoryteller && 'text-accent',
              isPlayer && 'text-primary',
              !isStoryteller && !isPlayer && 'text-foreground'
            )}
          >
            {message.senderName}
          </span>
          <span className="text-xs text-muted-foreground">
            {formatTime(message.timestamp)}
          </span>
        </div>

        <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
          {message.content}
        </p>
      </div>
    </div>
  )
}

function formatTime(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })
}
