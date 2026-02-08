import { useRef, useCallback, useEffect } from 'react'
import { useUIStore } from '@/stores'
import {
  LocationHeader,
  ChatDisplay,
  MessageInput,
  CharacterDrawer,
  PlayerDrawer,
} from './components'

const SWIPE_THRESHOLD = 50
const EDGE_ZONE = 30

export function AdventureTab() {
  const {
    setCharacterDrawerOpen,
    isCharacterDrawerOpen,
    setPlayerDrawerOpen,
    isPlayerDrawerOpen,
  } = useUIStore()

  const containerRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef(0)
  const touchCurrentX = useRef(0)
  const isDragging = useRef(false)
  const swipeEdge = useRef<'left' | 'right' | null>(null)

  const handleTouchStart = useCallback((e: TouchEvent) => {
    const containerWidth = containerRef.current?.clientWidth || 0
    const touchX = e.touches[0].clientX

    // Detect which edge the swipe starts from
    if (touchX <= EDGE_ZONE) {
      swipeEdge.current = 'left'
    } else if (touchX >= containerWidth - EDGE_ZONE) {
      swipeEdge.current = 'right'
    } else {
      swipeEdge.current = null
      return
    }

    touchStartX.current = touchX
    touchCurrentX.current = touchX
    isDragging.current = true
  }, [])

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!isDragging.current) return
    touchCurrentX.current = e.touches[0].clientX
  }, [])

  const handleTouchEnd = useCallback(() => {
    if (!isDragging.current) return
    isDragging.current = false

    const diff = touchCurrentX.current - touchStartX.current

    // Swipe right from left edge opens player drawer
    if (swipeEdge.current === 'left' && diff > SWIPE_THRESHOLD && !isPlayerDrawerOpen) {
      setPlayerDrawerOpen(true)
    }

    // Swipe left from right edge opens character drawer
    if (swipeEdge.current === 'right' && diff < -SWIPE_THRESHOLD && !isCharacterDrawerOpen) {
      setCharacterDrawerOpen(true)
    }

    swipeEdge.current = null
  }, [isCharacterDrawerOpen, isPlayerDrawerOpen, setCharacterDrawerOpen, setPlayerDrawerOpen])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    container.addEventListener('touchstart', handleTouchStart, { passive: true })
    container.addEventListener('touchmove', handleTouchMove, { passive: true })
    container.addEventListener('touchend', handleTouchEnd)

    return () => {
      container.removeEventListener('touchstart', handleTouchStart)
      container.removeEventListener('touchmove', handleTouchMove)
      container.removeEventListener('touchend', handleTouchEnd)
    }
  }, [handleTouchStart, handleTouchMove, handleTouchEnd])

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col h-full overflow-hidden"
    >
      <LocationHeader />
      <ChatDisplay />
      <MessageInput />
      <PlayerDrawer />
      <CharacterDrawer />
    </div>
  )
}
