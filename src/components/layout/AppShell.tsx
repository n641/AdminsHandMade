import { useState, type MouseEvent } from 'react'
import { Outlet } from 'react-router-dom'
import { X } from 'lucide-react'
import { AppSidebar } from './AppSidebar'
import { AppTopBar } from './AppTopBar'
import type { ShellConfig } from './types'

/**
 * Responsive app shell shared by every persona. Desktop (lg+) shows a fixed
 * 280px rail; below that the sidebar collapses into a hamburger-triggered
 * drawer. Pass a persona `config` (resolved strings + nav + footer).
 */
export function AppShell({ config }: { config: ShellConfig }) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const close = () => setDrawerOpen(false)

  // Close the drawer when a nav link / button inside it is activated.
  const closeOnNavigate = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a, button')) close()
  }

  return (
    <div className="flex min-h-svh bg-canvas">
      {/* Desktop rail */}
      <aside className="sticky top-0 hidden h-svh w-[280px] shrink-0 bg-blush shadow-card-sm lg:flex">
        <AppSidebar config={config} />
      </aside>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-hidden
            tabIndex={-1}
            onClick={close}
            className="absolute inset-0 cursor-default bg-ink/40 backdrop-blur-sm"
          />
          <div
            onClick={closeOnNavigate}
            className="absolute inset-y-0 start-0 flex w-[280px] max-w-[82vw] flex-col bg-blush shadow-card"
          >
            <div className="flex justify-end px-2 pt-2">
              <button
                type="button"
                onClick={close}
                aria-label={config.closeLabel}
                className="flex size-9 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <div className="min-h-0 flex-1">
              <AppSidebar config={config} />
            </div>
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <AppTopBar config={config} onMenuClick={() => setDrawerOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
