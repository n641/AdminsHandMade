import { NavLink } from 'react-router-dom'
import type { ComponentType } from 'react'
import type { LucideProps } from 'lucide-react'
import { cn } from '@/lib/cn'

interface SidebarNavItemProps {
  to: string
  label: string
  icon: ComponentType<LucideProps>
}

/**
 * A sidebar link. NavLink sets `aria-current="page"` on the active route; the
 * active style mirrors the Figma (mint tint + inline-end accent border).
 */
export function SidebarNavItem({ to, label, icon: Icon }: SidebarNavItemProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          'flex items-center gap-4 rounded-xl px-4 py-3 text-base transition-colors',
          isActive
            ? 'border-e-4 border-teal bg-mint/10 font-semibold text-teal'
            : 'text-ink-muted hover:bg-blush',
        )
      }
    >
      <Icon className="size-5 shrink-0" aria-hidden />
      <span>{label}</span>
    </NavLink>
  )
}
