import { useRef, useEffect } from 'react'
import { useGameStore } from '@/stores'
import { ChatMessage } from './ChatMessage'

export function ChatDisplay() {
  const { messages } = useGameStore()
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  return (
    <div
      ref={scrollRef}
      className="flex-1 overflow-y-auto"
    >
      {messages.length === 0 ? (
        <div className="flex items-center justify-center h-full text-muted-foreground">
          <p className="text-sm">The adventure awaits...</p>
        </div>
      ) : (
        <div className="divide-y divide-border/50">
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
        </div>
      )}
    </div>
  )
}
