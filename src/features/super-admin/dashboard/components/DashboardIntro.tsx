import { FileText } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/Button'

/** Page heading + primary "Generate Report" action. */
export function DashboardIntro() {
  const { t } = useTranslation('superAdmin')
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold text-ink">{t('intro.title')}</h1>
        <p className="text-ink-muted">{t('intro.subtitle')}</p>
      </div>
      <Button variant="brand" className="w-auto gap-2 px-6 py-3 text-sm">
        <FileText className="size-4" aria-hidden />
        {t('intro.generateReport')}
      </Button>
    </div>
  )
}
