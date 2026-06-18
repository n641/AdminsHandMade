import {
  LayoutDashboard,
  ShoppingBag,
  Wallet,
  Store,
  FileText,
  Tags,
  Image as ImageIcon,
  Users,
  Settings,
} from 'lucide-react'
import type { NavItem } from '@/components/layout/types'

/**
 * Super Admin sidebar, in display order (Figma 3:6876). Routes live under
 * `/admin/*`; labels resolve against the `superAdmin` i18n namespace.
 */
export const superAdminNav: NavItem[] = [
  { to: '/admin/dashboard', labelKey: 'nav.dashboard', icon: LayoutDashboard },
  { to: '/admin/orders', labelKey: 'nav.orders', icon: ShoppingBag },
  { to: '/admin/payments', labelKey: 'nav.payments', icon: Wallet },
  { to: '/admin/providers', labelKey: 'nav.providers', icon: Store },
  { to: '/admin/applications', labelKey: 'nav.applications', icon: FileText },
  { to: '/admin/categories', labelKey: 'nav.categories', icon: Tags },
  { to: '/admin/banners', labelKey: 'nav.banners', icon: ImageIcon },
  { to: '/admin/users', labelKey: 'nav.users', icon: Users },
  { to: '/admin/settings', labelKey: 'nav.settings', icon: Settings },
]
