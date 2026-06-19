import { Plus, HelpCircle, LogOut } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { AppShell } from '@/components/layout/AppShell'
import type { ShellConfig } from '@/components/layout/types'
import { useAuth } from '@/features/auth/context/useAuth'
import { useNotifications } from './notifications/hooks/useNotifications'
import { providerNav } from './navigation'

/** Provider shell — configures the shared responsive AppShell. */
export function ProviderLayout() {
  const { t } = useTranslation('provider')
  const { signOut } = useAuth()
  // Shared cache with the notifications page; drives the bell's unread dot.
  const { data: notifications } = useNotifications()

  const config: ShellConfig = {
    navItems: providerNav.map((n) => ({ to: n.to, label: t(n.labelKey), icon: n.icon })),
    navAriaLabel: t('nav.label'),
    brandSubtitle: t('brand.subtitle'),
    searchPlaceholder: t('topbar.searchPlaceholder'),
    searchLabel: t('topbar.searchLabel'),
    notificationsLabel: t('topbar.notifications'),
    notificationsHref: '/provider/notifications',
    notificationsUnread: notifications?.unreadCount ?? 0,
    helpLabel: t('topbar.help'),
    roleLabel: t('topbar.role'),
    menuLabel: t('nav.menu'),
    closeLabel: t('common.close'),
    sidebarFooter: (
      <div className="flex flex-col gap-2 border-t border-line pt-4">
        <Link
          to="/provider/products/new"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-4 py-2.5 text-sm font-bold text-white shadow-button transition-colors hover:bg-brand/90"
        >
          <Plus className="size-4" aria-hidden />
          {t('sidebar.newListing')}
        </Link>
        <Link
          to="/provider/help"
          className="flex items-center gap-3 rounded-xl px-4 py-2 text-sm font-semibold text-ink-muted transition-colors hover:bg-surface"
        >
          <HelpCircle className="size-5" aria-hidden />
          {t('sidebar.help')}
        </Link>
        <button
          type="button"
          onClick={() => void signOut()}
          className="flex items-center gap-3 rounded-xl px-4 py-2 text-sm font-semibold text-ink-muted transition-colors hover:bg-surface"
        >
          <LogOut className="size-5 rtl:rotate-180" aria-hidden />
          {t('sidebar.logout')}
        </button>
      </div>
    ),
  }

  return <AppShell config={config} />
}
