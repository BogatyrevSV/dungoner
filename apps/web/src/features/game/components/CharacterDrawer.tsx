import { useRef, useEffect, useCallback } from 'react'
import { X, Users } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useUIStore, useGameStore } from '@/stores'
import { CharacterBlock } from './CharacterBlock'

const SWIPE_THRESHOLD = 50
const DRAWER_WIDTH = 300

export function CharacterDrawer() {
  const { isCharacterDrawerOpen, setCharacterDrawerOpen } = useUIStore()
  const { characters } = useGameStore()

  const drawerRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef(0)
  const touchCurrentX = useRef(0)
  const isDragging = useRef(false)

  const handleTouchStart = useCallback((e: TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
    touchCurrentX.current = e.touches[0].clientX
    isDragging.current = true
  }, [])

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!isDragging.current) return
    touchCurrentX.current = e.touches[0].clientX

    const drawer = drawerRef.current
    if (!drawer) return

    const diff = touchCurrentX.current - touchStartX.current

    if (isCharacterDrawerOpen) {
      // Closing gesture (swipe left)
      if (diff < 0) {
        const translateX = Math.max(diff, -DRAWER_WIDTH)
        drawer.style.transform = `translateX(${translateX}px)`
      }
    }
  }, [isCharacterDrawerOpen])

  const handleTouchEnd = useCallback(() => {
    if (!isDragging.current) return
    isDragging.current = false

    const drawer = drawerRef.current
    if (!drawer) return

    const diff = touchCurrentX.current - touchStartX.current

    // Reset transform
    drawer.style.transform = ''

    if (isCharacterDrawerOpen && diff < -SWIPE_THRESHOLD) {
      setCharacterDrawerOpen(false)
    }
  }, [isCharacterDrawerOpen, setCharacterDrawerOpen])

  useEffect(() => {
    const drawer = drawerRef.current
    if (!drawer) return

    drawer.addEventListener('touchstart', handleTouchStart, { passive: true })
    drawer.addEventListener('touchmove', handleTouchMove, { passive: true })
    drawer.addEventListener('touchend', handleTouchEnd)

    return () => {
      drawer.removeEventListener('touchstart', handleTouchStart)
      drawer.removeEventListener('touchmove', handleTouchMove)
      drawer.removeEventListener('touchend', handleTouchEnd)
    }
  }, [handleTouchStart, handleTouchMove, handleTouchEnd])

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          'absolute inset-0 bg-black/50 transition-opacity z-40',
          isCharacterDrawerOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        )}
        onClick={() => setCharacterDrawerOpen(false)}
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        className={cn(
          'absolute top-0 right-0 h-full bg-secondary border-l border-border z-50',
          'transition-transform duration-300 ease-out',
          isCharacterDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        )}
        style={{ width: DRAWER_WIDTH }}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-2">
              <Users size={18} className="text-primary" />
              <span className="font-semibold text-foreground">Characters</span>
            </div>
            <button
              onClick={() => setCharacterDrawerOpen(false)}
              className="p-1.5 rounded-md hover:bg-muted transition-colors"
            >
              <X size={18} className="text-muted-foreground" />
            </button>
          </div>

          {/* Character List (NPCs only) */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {characters.filter(c => !c.isPlayer).map((character) => (
              <CharacterBlock key={character.id} character={character} />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
