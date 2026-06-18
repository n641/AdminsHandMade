import { Sparkles } from 'lucide-react'
import { useTranslation } from 'react-i18next'

/**
 * Stand-in for sections not yet built, so every sidebar link resolves during
 * review. `ns` selects the persona i18n namespace. Replaced as each screen lands.
 */
export function PlaceholderSection({ ns = 'superAdmin', titleKey }: { ns?: string; titleKey: string }) {
  const { t } = useTranslation(ns)
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-center">
      <span className="flex size-16 items-center justify-center rounded-2xl bg-blush text-brand">
        <Sparkles className="size-7" aria-hidden />
      </span>
      <h1 className="text-2xl font-bold text-ink">{t(titleKey)}</h1>
      <p className="text-ink-muted">{t('states.comingSoon')}</p>
    </div>
  )
}
