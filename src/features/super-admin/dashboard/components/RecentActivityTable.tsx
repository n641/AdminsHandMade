import type { ComponentType } from 'react'
import type { LucideProps } from 'lucide-react'
import { UserPlus, BadgeCheck, AlertTriangle, Filter, Download } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/cn'
import { Card } from '@/components/ui/Card'
import { IconButton } from '@/components/ui/IconButton'
import { StatusBadge, type BadgeTone } from '@/components/ui/StatusBadge'
import { formatActivityDate } from '@/lib/format'
import type { ActivityRow, ActivityStatus, ActivityType } from '../types'

interface TypeMeta {
  icon: ComponentType<LucideProps>
  iconClass: string
  titleKey: string
  actionKey: string
  /** Muted for passive actions ("Details"), brand for ones that need the admin. */
  actionClass: string
}

const TYPE_META: Record<ActivityType, TypeMeta> = {
  provider_application: {
    icon: UserPlus,
    iconClass: 'bg-mint/20 text-teal-ink',
    titleKey: 'activityType.provider_application',
    actionKey: 'activityAction.provider_application',
    actionClass: 'text-brand',
  },
  payment_verified: {
    icon: BadgeCheck,
    iconClass: 'bg-primary/20 text-primary',
    titleKey: 'activityType.payment_verified',
    actionKey: 'activityAction.payment_verified',
    actionClass: 'text-ink-muted',
  },
  refund_requested: {
    icon: AlertTriangle,
    iconClass: 'bg-danger-surface text-urgent',
    titleKey: 'activityType.refund_requested',
    actionKey: 'activityAction.refund_requested',
    actionClass: 'text-brand',
  },
}

const STATUS_TONE: Record<ActivityStatus, BadgeTone> = {
  pending_review: 'warning',
  completed: 'success',
  urgent: 'danger',
}

/** "Recent Platform Activity" table (Figma 3:6747). */
export function RecentActivityTable({ rows }: { rows: ActivityRow[] }) {
  const { t, i18n } = useTranslation('superAdmin')
  const headCellClass = 'px-6 py-4 text-start text-xs font-semibold uppercase tracking-wider text-ink-muted'

  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between border-b border-line-soft px-6 py-5">
        <h3 className="text-xl font-semibold text-ink">{t('activity.title')}</h3>
        <div className="flex items-center gap-2">
          <IconButton label={t('activity.filter')} className="size-9 rounded-lg">
            <Filter className="size-4" aria-hidden />
          </IconButton>
          <IconButton label={t('activity.download')} className="size-9 rounded-lg">
            <Download className="size-4" aria-hidden />
          </IconButton>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px]">
          <thead>
            <tr className="bg-blush/50">
              <th scope="col" className={headCellClass}>{t('activity.cols.type')}</th>
              <th scope="col" className={headCellClass}>{t('activity.cols.user')}</th>
              <th scope="col" className={headCellClass}>{t('activity.cols.date')}</th>
              <th scope="col" className={headCellClass}>{t('activity.cols.status')}</th>
              <th scope="col" className={headCellClass}>{t('activity.cols.action')}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const meta = TYPE_META[row.type]
              const Icon = meta.icon
              return (
                <tr key={row.id} className="border-t border-line-soft/60 align-middle">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          'flex size-10 shrink-0 items-center justify-center rounded-full',
                          meta.iconClass,
                        )}
                        aria-hidden
                      >
                        <Icon className="size-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-semibold text-ink">{t(meta.titleKey)}</p>
                        <p className="text-xs font-bold text-ink-muted">{row.reference}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-ink">{row.actorName}</p>
                    <p className="text-xs font-bold text-ink-muted">{row.actorMeta}</p>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-ink-muted">
                    {formatActivityDate(row.occurredAt, i18n.language)}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge tone={STATUS_TONE[row.status]}>{t(`status.${row.status}`)}</StatusBadge>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      type="button"
                      className={cn('text-sm font-semibold hover:underline', meta.actionClass)}
                    >
                      {t(meta.actionKey)}
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="border-t border-line-soft/60 bg-blush/30 py-4 text-center">
        <button type="button" className="text-sm font-semibold text-teal hover:underline">
          {t('activity.viewAll')}
        </button>
      </div>
    </Card>
  )
}
