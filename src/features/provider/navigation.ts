import { LayoutDashboard, Package, ClipboardList, Wallet, Star, Store } from 'lucide-react'
import type { NavItem } from '@/components/layout/types'

/**
 * Provider sidebar, in display order (Figma 3:4570). Routes live under
 * `/provider/*`; labels resolve against the `provider` i18n namespace.
 */
export const providerNav: NavItem[] = [
  { to: '/provider/dashboard', labelKey: 'nav.dashboard', icon: LayoutDashboard },
  { to: '/provider/products', labelKey: 'nav.products', icon: Package },
  { to: '/provider/orders', labelKey: 'nav.orders', icon: ClipboardList },
  { to: '/provider/payments', labelKey: 'nav.payments', icon: Wallet },
  { to: '/provider/reviews', labelKey: 'nav.reviews', icon: Star },
  { to: '/provider/settings', labelKey: 'nav.settings', icon: Store },
]
