import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/**
 * Semantic tone for status pills. Kept abstract (not tied to a specific
 * `order_status`) so the same component serves dashboard activity, order
 * states, payment states and moderation states once the backend is wired —
 * callers map their domain enum to a tone via a small lookup map.
 */
export type BadgeTone = 'success' | 'warning' | 'danger' | 'neutral' | 'info'

const TONES: Record<BadgeTone, string> = {
  success: 'bg-mint/20 text-teal-ink',
  warning: 'bg-warning/10 text-warning-ink',
  danger: 'bg-danger-surface text-urgent',
  neutral: 'bg-blush text-ink-muted',
  info: 'bg-blush text-teal',
}

interface StatusBadgeProps {
  tone?: BadgeTone
  children: ReactNode
  className?: string
}

export function StatusBadge({ tone = 'neutral', children, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap',
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
