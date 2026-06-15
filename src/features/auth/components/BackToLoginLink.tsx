import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/cn'

export function BackToLoginLink({ className }: { className?: string }) {
  const { t } = useTranslation('auth')
  return (
    <Link
      to="/login"
      className={cn(
        'inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-brand',
        className,
      )}
    >
      <ArrowLeft className="size-3.5 rtl:rotate-180" aria-hidden />
      {t('links.backToLogin')}
    </Link>
  )
}
