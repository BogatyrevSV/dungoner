import { useRef, useEffect, useCallback } from 'react'
import { X, User, Backpack, Sparkles, Swords } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useUIStore, useGameStore } from '@/stores'
import type { PlayerDrawerTab } from '@/stores/uiStore'
import { StatBlock } from './StatBlock'

const SWIPE_THRESHOLD = 50
const DRAWER_WIDTH = 300

const TABS: { id: PlayerDrawerTab; label: string; icon: typeof Backpack }[] = [
  { id: 'inventory', label: 'Inventory', icon: Backpack },
  { id: 'spells', label: 'Spells', icon: Sparkles },
  { id: 'actions', label: 'Actions', icon: Swords },
]

export function PlayerDrawer() {
  const { isPlayerDrawerOpen, setPlayerDrawerOpen, playerDrawerTab, setPlayerDrawerTab } = useUIStore()
  const { characters } = useGameStore()

  const playerCharacter = characters.find(c => c.isPlayer)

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

    const diff = touchStartX.current - touchCurrentX.current

    if (isPlayerDrawerOpen) {
      // Closing gesture (swipe right)
      if (diff < 0) {
        const translateX = Math.min(Math.abs(diff), DRAWER_WIDTH)
        drawer.style.transform = `translateX(-${translateX}px)`
      }
    }
  }, [isPlayerDrawerOpen])

  const handleTouchEnd = useCallback(() => {
    if (!isDragging.current) return
    isDragging.current = false

    const drawer = drawerRef.current
    if (!drawer) return

    const diff = touchStartX.current - touchCurrentX.current

    // Reset transform
    drawer.style.transform = ''

    if (isPlayerDrawerOpen && diff < -SWIPE_THRESHOLD) {
      setPlayerDrawerOpen(false)
    }
  }, [isPlayerDrawerOpen, setPlayerDrawerOpen])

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

  if (!playerCharacter) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          'absolute inset-0 bg-black/50 transition-opacity z-40',
          isPlayerDrawerOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        )}
        onClick={() => setPlayerDrawerOpen(false)}
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        className={cn(
          'absolute top-0 left-0 h-full bg-secondary border-r border-border z-50',
          'transition-transform duration-300 ease-out',
          isPlayerDrawerOpen ? 'translate-x-0' : '-translate-x-full'
        )}
        style={{ width: DRAWER_WIDTH }}
      >
        <div className="flex flex-col h-full">
          {/* Header with close button */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <span className="font-semibold text-foreground">Character</span>
            <button
              onClick={() => setPlayerDrawerOpen(false)}
              className="p-1.5 rounded-md hover:bg-muted transition-colors"
            >
              <X size={18} className="text-muted-foreground" />
            </button>
          </div>

          {/* Character Card */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0">
                {playerCharacter.avatarUrl ? (
                  <img
                    src={playerCharacter.avatarUrl}
                    alt={playerCharacter.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <User size={32} />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-lg font-bold text-foreground truncate">
                  {playerCharacter.name}
                </h2>
                <span className="text-sm text-muted-foreground">Player Character</span>
              </div>
            </div>

            <StatBlock stats={playerCharacter.stats} />
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-4">
            <TabContent activeTab={playerDrawerTab} />
          </div>

          {/* Tab Bar */}
          <div className="flex border-t border-border">
            {TABS.map((tab) => {
              const Icon = tab.icon
              const isActive = playerDrawerTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setPlayerDrawerTab(tab.id)}
                  className={cn(
                    'flex-1 flex flex-col items-center gap-1 py-3 transition-colors',
                    isActive
                      ? 'text-primary bg-primary/10'
                      : 'text-muted-foreground hover:bg-muted'
                  )}
                >
                  <Icon size={20} />
                  <span className="text-xs font-medium">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </>
  )
}

function TabContent({ activeTab }: { activeTab: PlayerDrawerTab }) {
  switch (activeTab) {
    case 'inventory':
      return (
        <div className="text-center text-muted-foreground py-8">
          <Backpack size={32} className="mx-auto mb-2 opacity-50" />
          <p className="text-sm">Inventory is empty</p>
        </div>
      )
    case 'spells':
      return (
        <div className="text-center text-muted-foreground py-8">
          <Sparkles size={32} className="mx-auto mb-2 opacity-50" />
          <p className="text-sm">No spells learned</p>
        </div>
      )
    case 'actions':
      return (
        <div className="text-center text-muted-foreground py-8">
          <Swords size={32} className="mx-auto mb-2 opacity-50" />
          <p className="text-sm">No actions available</p>
        </div>
      )
    default:
      return null
  }
}
