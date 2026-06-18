import { Calendar, ChevronDown } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { formatDate } from '@/lib/format'

/** Greeting + reporting-period pill. */
export function WelcomeSection({ period }: { period: { from: string; to: string } }) {
  const { t, i18n } = useTranslation('provider')
  const range = `${formatDate(period.from, i18n.language)} - ${formatDate(period.to, i18n.language)}`
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-ink sm:text-3xl">{t('dashboard.welcomeTitle')}</h1>
        <p className="text-ink-muted">{t('dashboard.welcomeSubtitle')}</p>
      </div>
      <div className="inline-flex items-center gap-3 rounded-2xl border border-line-soft bg-blush px-4 py-3 shadow-pill">
        <Calendar className="size-4 text-ink-muted" aria-hidden />
        <span className="text-sm font-semibold text-ink-muted">{range}</span>
        <ChevronDown className="size-4 text-ink-muted/60" aria-hidden />
      </div>
    </div>
  )
}
