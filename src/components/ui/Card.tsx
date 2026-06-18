import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

/**
 * White surface panel shared by every dashboard section (KPI cards, chart,
 * tables). Defaults to the 24px section radius; pass `className` to override
 * (e.g. `rounded-tile` for the smaller KPI cards).
 */
export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('rounded-panel border border-line-soft bg-surface shadow-card-sm', className)}
      {...props}
    />
  )
}
