import { ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/Card'
import { initials } from '@/lib/initials'
import type { SpotlightProvider } from '../types'

/** "New Spotlight" card — recently joined / trending providers (Figma 3:6715). */
export function NewSpotlight({ providers }: { providers: SpotlightProvider[] }) {
  const { t } = useTranslation('superAdmin')
  return (
    <Card className="flex flex-col justify-between border-2 border-dashed border-line bg-canvas p-6">
      <div className="flex flex-col gap-2">
        <h3 className="text-xl font-semibold text-ink">{t('spotlight.title')}</h3>
        <p className="text-ink-muted">{t('spotlight.subtitle')}</p>

        <ul className="flex flex-col gap-4 pt-4">
          {providers.map((provider) => (
            <li
              key={provider.id}
              className="flex items-center gap-4 rounded-2xl border border-white bg-white/60 p-3 backdrop-blur-[2px]"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-teal/10 text-sm font-bold text-teal">
                {initials(provider.storeName)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink">{provider.storeName}</p>
                <p className="text-xs font-bold text-teal">{provider.location}</p>
              </div>
              <ChevronRight className="size-5 shrink-0 text-ink-muted/50 rtl:rotate-180" aria-hidden />
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        className="mt-4 rounded-xl border border-teal py-3 text-sm font-semibold text-teal transition-colors hover:bg-teal/5"
      >
        {t('spotlight.viewAll')}
      </button>
    </Card>
  )
}
