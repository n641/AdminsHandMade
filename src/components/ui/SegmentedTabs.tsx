import { cn } from '@/lib/cn'

export interface Segment {
  value: string
  label: string
  badge?: string | number
}

interface SegmentedTabsProps {
  items: Segment[]
  value: string
  onChange?: (value: string) => void
  className?: string
}

/** Pill segmented control (filter tabs). The active segment reads as a white pill. */
export function SegmentedTabs({ items, value, onChange, className }: SegmentedTabsProps) {
  return (
    <div className={cn('inline-flex items-center gap-1 rounded-lg bg-blush p-1', className)} role="tablist">
      {items.map((item) => {
        const active = item.value === value
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange?.(item.value)}
            className={cn(
              'rounded-md px-4 py-1.5 text-sm font-bold transition-colors',
              active ? 'bg-surface text-brand shadow-card-sm' : 'text-ink-muted hover:text-brand',
            )}
          >
            {item.label}
            {item.badge != null && <span className="ms-1 opacity-80">({item.badge})</span>}
          </button>
        )
      })}
    </div>
  )
}
