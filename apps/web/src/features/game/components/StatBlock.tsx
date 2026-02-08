import { cn } from '@/lib/utils'
import type { Stat } from '@/types'

interface StatBlockProps {
  stats: Stat[]
}

export function StatBlock({ stats }: StatBlockProps) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="flex flex-col items-center p-2 rounded-md bg-muted/50"
        >
          <span className="text-xs text-muted-foreground font-medium">
            {stat.name}
          </span>
          {stat.maxValue !== undefined ? (
            <div className="w-full mt-1">
              <div className="flex justify-center text-xs font-semibold text-foreground">
                {stat.value}/{stat.maxValue}
              </div>
              <div className="w-full h-1.5 mt-1 rounded-full bg-muted overflow-hidden">
                <div
                  className={cn(
                    'h-full rounded-full transition-all',
                    stat.value / stat.maxValue > 0.5
                      ? 'bg-green-500'
                      : stat.value / stat.maxValue > 0.25
                      ? 'bg-yellow-500'
                      : 'bg-red-500'
                  )}
                  style={{ width: `${(stat.value / stat.maxValue) * 100}%` }}
                />
              </div>
            </div>
          ) : (
            <span className="text-sm font-bold text-foreground">
              {stat.value}
            </span>
          )}
        </div>
      ))}
    </div>
  )
}
