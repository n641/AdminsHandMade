import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/cn'
import { Card } from '@/components/ui/Card'
import { SegmentedTabs } from '@/components/ui/SegmentedTabs'
import { formatNumber } from '@/lib/format'
import type { SalesPoint } from '../types'

// Cycled bar fills give the "artisanal" multi-tone look from the design.
const BAR_FILLS = ['bg-blush', 'bg-primary', 'bg-mint', 'bg-brand', 'bg-blush', 'bg-primary', 'bg-brand']

/** "Sales Overview" weekly bar chart (Figma 3:4238), drawn with flex bars. */
export function SalesOverviewChart({ data, className }: { data: SalesPoint[]; className?: string }) {
  const { t, i18n } = useTranslation('provider')
  const [range, setRange] = useState('weekly')
  const max = Math.max(...data.map((d) => d.amount), 1)
  const weekday = (iso: string) =>
    new Intl.DateTimeFormat(i18n.language, { weekday: 'short' }).format(new Date(iso))

  return (
    <Card className={cn('flex flex-col gap-6 p-6', className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-semibold text-ink">{t('dashboard.salesOverview')}</h3>
        <SegmentedTabs
          value={range}
          onChange={setRange}
          items={[
            { value: 'weekly', label: t('dashboard.weekly') },
            { value: 'monthly', label: t('dashboard.monthly') },
          ]}
        />
      </div>

      <div dir="ltr" className="flex h-64 items-end justify-between gap-2 sm:gap-4">
        {data.map((point, i) => (
          <div key={point.date} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
            <div
              className={cn('w-full max-w-[44px] rounded-t-xl', BAR_FILLS[i % BAR_FILLS.length])}
              style={{ height: `${Math.max((point.amount / max) * 100, 4)}%` }}
              title={formatNumber(point.amount, i18n.language)}
            />
            <span className="text-xs font-bold text-ink-muted/70">{weekday(point.date)}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}
