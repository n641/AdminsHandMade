import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/cn'
import { Card } from '@/components/ui/Card'
import { formatMonthShort } from '@/lib/format'
import type { RevenuePoint } from '../types'

const RANGES = ['6m', '1y', 'all'] as const

// SVG user-space box; rendered with non-uniform scaling, so stroke width is
// kept visually constant via `vectorEffect="non-scaling-stroke"`.
const VIEW_W = 100
const VIEW_H = 40
const PAD_TOP = 4

function buildPaths(values: number[]) {
  const max = Math.max(...values)
  const min = Math.min(...values)
  const span = max - min || 1
  const stepX = values.length > 1 ? VIEW_W / (values.length - 1) : VIEW_W
  const points = values.map((v, i) => {
    const x = i * stepX
    const y = VIEW_H - ((v - min) / span) * (VIEW_H - PAD_TOP)
    return `${x.toFixed(2)},${y.toFixed(2)}`
  })
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p}`).join(' ')
  const area = `${line} L${VIEW_W},${VIEW_H} L0,${VIEW_H} Z`
  return { line, area }
}

/** "Revenue Growth" area chart (Figma 3:6674), drawn inline from the data series. */
export function RevenueChart({ data, className }: { data: RevenuePoint[]; className?: string }) {
  const { t, i18n } = useTranslation('superAdmin')
  const { line, area } = buildPaths(data.map((d) => d.revenue))

  return (
    <Card className={cn('flex flex-col gap-6 p-6', className)}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-ink">{t('revenue.title')}</h3>
          <p className="text-xs font-bold text-ink-muted">{t('revenue.subtitle', { year: 2024 })}</p>
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-blush p-1">
          {RANGES.map((range, i) => (
            <button
              key={range}
              type="button"
              className={cn(
                'rounded-md px-3 py-1 text-xs font-bold transition-colors',
                i === 0 ? 'bg-surface text-brand shadow-card-sm' : 'text-ink-muted hover:text-brand',
              )}
            >
              {t(`revenue.range.${range}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Time series reads left-to-right in both languages. */}
      <div dir="ltr" className="flex flex-1 flex-col gap-3">
        <svg
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          preserveAspectRatio="none"
          className="h-64 w-full"
          role="img"
          aria-label={t('revenue.title')}
        >
          <defs>
            <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
              {/* mirrors --color-brand */}
              <stop offset="0%" stopColor="#ae3029" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#ae3029" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={area} fill="url(#revenueFill)" />
          <path
            d={line}
            fill="none"
            className="stroke-brand"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="flex justify-between px-1">
          {data.map((point) => (
            <span key={point.date} className="text-xs font-bold text-ink-muted/60">
              {formatMonthShort(point.date, i18n.language)}
            </span>
          ))}
        </div>
      </div>
    </Card>
  )
}
