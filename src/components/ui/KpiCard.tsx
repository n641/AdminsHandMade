import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Card } from './Card'

type HintTone = 'positive' | 'muted' | 'danger'

export interface KpiHint {
  /** Small leading icon (e.g. a trend arrow). */
  icon?: ReactNode
  text: string
  tone?: HintTone
}

const HINT_TONES: Record<HintTone, string> = {
  positive: 'text-positive',
  muted: 'text-ink-muted',
  danger: 'text-brand',
}

export interface KpiCardProps {
  icon: ReactNode
  /** Tint for the icon tile, e.g. `bg-mint/30 text-teal-ink`. */
  iconClassName?: string
  label: string
  value: string
  /** Trailing unit shown small next to the value (e.g. "EGP"). */
  unit?: string
  hint?: KpiHint
  /** Top-right slot (e.g. a status pill or a trend chip). */
  badge?: ReactNode
  /** Extra classes for the value (e.g. `text-brand`). */
  valueClassName?: string
  /** Draws attention (used by "Pending Applications"): red outline + tint. */
  highlighted?: boolean
}

export function KpiCard({
  icon,
  iconClassName,
  label,
  value,
  unit,
  hint,
  badge,
  valueClassName,
  highlighted,
}: KpiCardProps) {
  return (
    <Card
      className={cn(
        'flex flex-col gap-1 rounded-tile p-6',
        highlighted && 'border-2 border-brand/20 bg-gradient-to-br from-brand/5 to-transparent',
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className={cn(
            'flex size-12 items-center justify-center rounded-xl',
            iconClassName ?? 'bg-blush text-brand',
          )}
          aria-hidden
        >
          {icon}
        </span>
        {badge}
      </div>

      <p className="pt-3 text-xs font-bold uppercase tracking-wider text-ink-muted">{label}</p>

      <p className={cn('text-2xl font-bold text-ink', highlighted && 'text-brand', valueClassName)}>
        {value}
        {unit && <span className="ms-1 text-sm font-normal text-ink-muted">{unit}</span>}
      </p>

      {hint && (
        <p
          className={cn(
            'flex items-center gap-1 pt-1 text-xs font-bold',
            highlighted ? 'text-brand' : HINT_TONES[hint.tone ?? 'muted'],
          )}
        >
          {hint.icon}
          {hint.text}
        </p>
      )}
    </Card>
  )
}
