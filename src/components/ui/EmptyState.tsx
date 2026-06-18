import type { ReactNode } from 'react'
import { Inbox } from 'lucide-react'

/** Friendly placeholder for empty tables/lists. */
export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: ReactNode
  title: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-blush text-brand">
        {icon ?? <Inbox className="size-6" aria-hidden />}
      </span>
      <div className="space-y-1">
        <p className="font-semibold text-ink">{title}</p>
        {description && <p className="text-sm text-ink-muted">{description}</p>}
      </div>
      {action}
    </div>
  )
}
