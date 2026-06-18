import { useTranslation } from 'react-i18next'
import { AppShell } from './AppShell'
import type { ShellConfig } from './types'
import { superAdminNav } from '@/features/super-admin/navigation'
import { useAuth } from '@/features/auth/context/useAuth'
import { initials } from '@/lib/initials'

/** Super Admin shell — configures the shared responsive AppShell. */
export function AdminLayout() {
  const { t } = useTranslation('superAdmin')
  const { user, signOut } = useAuth()

  const config: ShellConfig = {
    navItems: superAdminNav.map((n) => ({ to: n.to, label: t(n.labelKey), icon: n.icon })),
    navAriaLabel: t('nav.label'),
    brandSubtitle: t('brand.subtitle'),
    searchPlaceholder: t('topbar.searchPlaceholder'),
    searchLabel: t('topbar.searchLabel'),
    notificationsLabel: t('topbar.notifications'),
    helpLabel: t('topbar.help'),
    roleLabel: t('topbar.role'),
    menuLabel: t('nav.menu'),
    closeLabel: t('common.close'),
    sidebarFooter: (
      <div className="flex items-center gap-3 border-t border-line pt-4">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-ink">
          {initials(user?.email)}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ink" title={user?.email ?? undefined}>
            {t('profile.title')}
          </p>
          <button
            type="button"
            onClick={() => void signOut()}
            className="text-xs font-bold text-ink-muted/70 transition-colors hover:text-brand"
          >
            {t('profile.logout')}
          </button>
        </div>
      </div>
    ),
  }

  return <AppShell config={config} />
}
