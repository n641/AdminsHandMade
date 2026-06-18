import type { ComponentType, ReactNode } from 'react'
import type { LucideProps } from 'lucide-react'

/** A single sidebar destination. `labelKey` is resolved against the shell's i18n namespace. */
export interface NavItem {
  to: string
  labelKey: string
  icon: ComponentType<LucideProps>
}

/** A nav destination with its label already resolved (what the shell renders). */
export interface ResolvedNavItem {
  to: string
  label: string
  icon: ComponentType<LucideProps>
}

/**
 * Everything the generic responsive shell needs, resolved by each persona's
 * layout (so AppShell stays presentational and i18n-namespace-agnostic).
 */
export interface ShellConfig {
  navItems: ResolvedNavItem[]
  navAriaLabel: string
  brandSubtitle: string
  searchPlaceholder: string
  searchLabel: string
  notificationsLabel: string
  helpLabel: string
  roleLabel: string
  menuLabel: string
  closeLabel: string
  /** Persona-specific footer (e.g. profile+logout, or New Listing CTA). */
  sidebarFooter?: ReactNode
}
