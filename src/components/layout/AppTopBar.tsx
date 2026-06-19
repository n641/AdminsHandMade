import { Menu, Search, Bell, HelpCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/cn'
import { IconButton } from '@/components/ui/IconButton'
import { LanguageToggle } from '@/components/ui/LanguageToggle'
import { useAuth } from '@/features/auth/context/useAuth'
import { initials } from '@/lib/initials'
import type { ShellConfig } from './types'

/** Sticky top bar: hamburger (mobile) · search · language · actions · profile. */
export function AppTopBar({ config, onMenuClick }: { config: ShellConfig; onMenuClick: () => void }) {
  const { user } = useAuth()
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-line-soft bg-canvas px-4 md:px-10">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label={config.menuLabel}
          className="flex size-10 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-blush lg:hidden"
        >
          <Menu className="size-5" aria-hidden />
        </button>
        <label className="hidden w-full max-w-md items-center gap-2 rounded-full border border-line bg-blush px-4 py-2 sm:flex">
          <Search className="size-4 shrink-0 text-ink-muted/60" aria-hidden />
          <input
            type="search"
            placeholder={config.searchPlaceholder}
            aria-label={config.searchLabel}
            className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-muted/50"
          />
        </label>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <LanguageToggle className="hidden md:flex" />
        <NotificationsBell config={config} />
        <IconButton label={config.helpLabel}>
          <HelpCircle className="size-5" aria-hidden />
        </IconButton>
        <span className="mx-1 hidden h-8 w-px bg-line/50 sm:block" aria-hidden />
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="flex size-8 items-center justify-center rounded-full bg-brand/10 text-xs font-bold text-brand ring-2 ring-brand/10">
            {initials(user?.email)}
          </span>
          <span className="hidden text-sm font-semibold text-ink-muted md:block">{config.roleLabel}</span>
        </div>
      </div>
    </header>
  )
}

/** Bell that links to the notifications screen (when configured) and shows an unread dot. */
function NotificationsBell({ config }: { config: ShellConfig }) {
  const hasUnread = (config.notificationsUnread ?? 0) > 0
  const dot = hasUnread && (
    <span className="absolute end-2 top-2 size-2 rounded-full bg-brand ring-2 ring-canvas" aria-hidden />
  )

  if (config.notificationsHref) {
    return (
      <Link
        to={config.notificationsHref}
        aria-label={config.notificationsLabel}
        className={cn(
          'relative flex size-10 items-center justify-center rounded-full text-ink-muted',
          'transition-colors hover:bg-blush focus-visible:bg-blush',
        )}
      >
        <Bell className="size-5" aria-hidden />
        {dot}
      </Link>
    )
  }

  return (
    <IconButton label={config.notificationsLabel} className="relative">
      <Bell className="size-5" aria-hidden />
      {dot}
    </IconButton>
  )
}
