import type { ComponentType } from 'react'
import { Link } from 'react-router-dom'
import type { LucideProps } from 'lucide-react'
import { ShoppingBag, Receipt, Star, PackageX, BadgeCheck, Megaphone } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/cn'
import { formatActivityDate } from '@/lib/format'
import type { NotificationType, ProviderNotification } from '../types'

const TYPE_META: Record<NotificationType, { icon: ComponentType<LucideProps>; tint: string }> = {
  new_order: { icon: ShoppingBag, tint: 'bg-mint/30 text-teal-ink' },
  receipt_uploaded: { icon: Receipt, tint: 'bg-warning/20 text-warning-ink' },
  new_review: { icon: Star, tint: 'bg-primary/20 text-primary' },
  out_of_stock: { icon: PackageX, tint: 'bg-danger-surface text-urgent' },
  payment_verified: { icon: BadgeCheck, tint: 'bg-mint/30 text-teal-ink' },
  announcement: { icon: Megaphone, tint: 'bg-blush text-brand' },
}

export function NotificationItem({ notification }: { notification: ProviderNotification }) {
  const { t, i18n } = useTranslation('provider')
  const meta = TYPE_META[notification.type]
  const Icon = meta.icon
  const unread = !notification.read

  const inner = (
    <>
      <span className={cn('flex size-11 shrink-0 items-center justify-center rounded-xl', meta.tint)} aria-hidden>
        <Icon className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-ink">{t(`notifications.types.${notification.type}.title`, notification.params)}</p>
        <p className="truncate text-sm text-ink-muted">{t(`notifications.types.${notification.type}.body`, notification.params)}</p>
        <p className="mt-1 text-xs text-ink-muted/70">{formatActivityDate(notification.createdAt, i18n.language)}</p>
      </div>
      {unread && <span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-brand" aria-label={t('notifications.unread')} />}
    </>
  )

  const className = cn(
    'flex items-start gap-4 px-6 py-4 transition-colors',
    unread ? 'bg-blush/40' : 'bg-surface',
    notification.href && 'hover:bg-blush',
  )

  return notification.href ? (
    <Link to={notification.href} className={className}>
      {inner}
    </Link>
  ) : (
    <div className={className}>{inner}</div>
  )
}
