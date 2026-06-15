import { useTranslation } from 'react-i18next'
import { Spinner } from './Spinner'

export function FullPageLoader() {
  const { t } = useTranslation()
  return (
    <div className="flex min-h-svh items-center justify-center bg-canvas text-brand">
      <Spinner className="size-8" />
      <span className="sr-only">{t('loading')}</span>
    </div>
  )
}
