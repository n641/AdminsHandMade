import type { ReactNode } from 'react'
import { LanguageToggle } from '@/components/ui/LanguageToggle'
import { AuthFooter } from './AuthFooter'

interface AuthLayoutProps {
  /** Left illustration panel content (hidden below `lg`). */
  aside: ReactNode
  /** Right-side content, typically an <AuthCard>. */
  children: ReactNode
  footerVariant?: 'love' | 'rights'
  footerLinks?: boolean
}

/**
 * Split-screen auth chrome shared by every auth screen: blush illustration panel
 * on the inline-start, form panel on the end, a floating language toggle and a
 * footer. Collapses to a single centered column below the `lg` breakpoint, which
 * matches the mobile designs.
 */
export function AuthLayout({
  aside,
  children,
  footerVariant = 'love',
  footerLinks = false,
}: AuthLayoutProps) {
  return (
    <div className="relative flex min-h-svh flex-col bg-canvas">
      <LanguageToggle className="absolute end-6 top-6 z-10 sm:end-10 sm:top-10" />

      <div className="flex flex-1 flex-col lg:flex-row">
        <aside className="relative hidden flex-1 items-center justify-center overflow-hidden bg-blush p-10 lg:flex">
          {aside}
        </aside>
        <main className="flex flex-1 items-center justify-center p-6 sm:p-10">{children}</main>
      </div>

      <AuthFooter variant={footerVariant} links={footerLinks} />
    </div>
  )
}
