import { SidebarNavItem } from './SidebarNavItem'
import type { ShellConfig } from './types'
import logo from '@/assets/brand/logo.svg'

/**
 * Presentational sidebar content (brand · nav · persona footer). Fills its
 * container — used both in the desktop rail and inside the mobile drawer.
 */
export function AppSidebar({ config }: { config: ShellConfig }) {
  return (
    <div className="flex h-full w-full flex-col gap-4 py-8">
      <div className="flex flex-col gap-1.5 px-6 pb-4">
        <img src={logo} alt="HandMade" className="h-10 w-auto self-start" />
        <p className="ps-1 text-xs font-bold text-ink-muted/70">{config.brandSubtitle}</p>
      </div>

      <nav className="flex flex-1 flex-col gap-1 overflow-auto px-4" aria-label={config.navAriaLabel}>
        {config.navItems.map((item) => (
          <SidebarNavItem key={item.to} to={item.to} label={item.label} icon={item.icon} />
        ))}
      </nav>

      {config.sidebarFooter && <div className="px-6">{config.sidebarFooter}</div>}
    </div>
  )
}
