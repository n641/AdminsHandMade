import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/cn'

interface AuthFooterProps {
  /** `love` → login tagline; `rights` → all-rights-reserved (forgot / reset). */
  variant?: 'love' | 'rights'
  links?: boolean
}

export function AuthFooter({ variant = 'love', links = false }: AuthFooterProps) {
  const { t } = useTranslation('auth')
  return (
    <footer className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 p-4 text-xs text-ink-muted">
      <span className={cn(variant === 'love' && 'font-bold opacity-60')}>
        {t(variant === 'love' ? 'footer.copyrightLove' : 'footer.copyrightRights')}
      </span>
      {links && (
        <nav className="flex gap-6">
          <a href="#" className="transition-colors hover:text-brand">
            {t('footer.help')}
          </a>
          <a href="#" className="transition-colors hover:text-brand">
            {t('footer.privacy')}
          </a>
        </nav>
      )}
    </footer>
  )
}
