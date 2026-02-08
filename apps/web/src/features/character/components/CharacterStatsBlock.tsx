import { StatBlock } from '@/features/game/components/StatBlock'
import type { Stat } from '@/types'

interface CharacterStatsBlockProps {
  stats: Stat[]
}

export function CharacterStatsBlock({ stats }: CharacterStatsBlockProps) {
  return (
    <div className="p-4 rounded-lg bg-card border border-border">
      <h3 className="text-sm font-semibold text-muted-foreground mb-3">
        Stats
      </h3>
      <StatBlock stats={stats} />
    </div>
  )
}
