import { MapPin } from 'lucide-react'
import { useGameStore } from '@/stores'

export function LocationHeader() {
  const { currentLocation } = useGameStore()

  if (!currentLocation) {
    return null
  }

  return (
    <div className="flex items-center gap-2 px-4 py-3 bg-secondary border-b border-border">
      <MapPin size={18} className="text-primary shrink-0" />
      <div className="min-w-0">
        <h2 className="text-sm font-semibold text-foreground truncate">
          {currentLocation.name}
        </h2>
        {currentLocation.description && (
          <p className="text-xs text-muted-foreground truncate">
            {currentLocation.description}
          </p>
        )}
      </div>
    </div>
  )
}
