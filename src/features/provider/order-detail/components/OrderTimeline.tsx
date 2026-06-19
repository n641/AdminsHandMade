import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/cn'
import { Card } from '@/components/ui/Card'
import { formatActivityDate } from '@/lib/format'
import type { TimelineStep } from '../types'

/** Vertical fulfilment timeline (Order Placed → … → Delivered). */
export function OrderTimeline({ steps }: { steps: TimelineStep[] }) {
  const { t, i18n } = useTranslation('provider')
  return (
    <Card className="p-6">
      <h3 className="text-lg font-bold text-ink">{t('orderDetail.timelineTitle')}</h3>
      <ol className="mt-4 flex flex-col">
        {steps.map((step, i) => {
          const last = i === steps.length - 1
          return (
            <li key={step.key} className="flex gap-3">
              <div className="flex flex-col items-center">
                <span
                  className={cn(
                    'flex size-4 shrink-0 items-center justify-center rounded-full border-2',
                    step.state === 'done' && 'border-brand bg-brand',
                    step.state === 'current' && 'border-brand bg-surface',
                    step.state === 'upcoming' && 'border-line bg-surface',
                  )}
                >
                  {step.state === 'done' && <span className="size-1.5 rounded-full bg-white" />}
                </span>
                {!last && <span className="w-0.5 flex-1 bg-line" />}
              </div>
              <div className={cn('pb-6', step.state === 'upcoming' && 'opacity-50')}>
                <p className="text-sm font-semibold text-ink">{t(`orderDetail.timeline.${step.key}`)}</p>
                {step.at ? (
                  <p className="text-xs text-ink-muted">{formatActivityDate(step.at, i18n.language)}</p>
                ) : step.state === 'current' ? (
                  <p className="text-xs text-ink-muted">{t('orderDetail.timelinePending')}</p>
                ) : null}
              </div>
            </li>
          )
        })}
      </ol>
    </Card>
  )
}
