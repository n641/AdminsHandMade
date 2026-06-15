import { Globe } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/cn'
import { toggleLanguage } from '@/config/i18n'

export function LanguageToggle({ className }: { className?: string }) {
  const { i18n } = useTranslation()
  const isArabic = i18n.language.startsWith('ar')

  return (
    <button
      type="button"
      onClick={() => void toggleLanguage()}
      aria-label="Toggle language"
      className={cn(
        'flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm tracking-[0.14px]',
        'text-ink-muted shadow-pill backdrop-blur-[2px] transition-colors hover:bg-white',
        className,
      )}
    >
      <Globe className="size-4" aria-hidden />
      <span className={cn(!isArabic && 'font-bold')}>English</span>
      <span aria-hidden className="opacity-60">
        /
      </span>
      <span className={cn(isArabic && 'font-bold')}>العربية</span>
    </button>
  )
}
