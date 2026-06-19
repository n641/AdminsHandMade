import { useState } from 'react'
import { CheckCheck, BellOff } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/Card'
import { SegmentedTabs } from '@/components/ui/SegmentedTabs'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageHeader } from '@/components/ui/PageHeader'
import { PageSkeleton } from '@/components/ui/PageSkeleton'
import { ErrorState } from '@/components/ui/ErrorState'
import { useNotifications } from './hooks/useNotifications'
import { NotificationItem } from './components/NotificationItem'

type Tab = 'all' | 'unread'

export function NotificationsPage() {
  const { t } = useTranslation('provider')
  const { data, isPending, isError, refetch } = useNotifications()
  const [tab, setTab] = useState<Tab>('all')

  if (isPending) return <PageSkeleton stats={0} />
  if (isError || !data) {
    return (
      <ErrorState
        title={t('states.error.title')}
        message={t('states.error.message')}
        retryLabel={t('states.error.retry')}
        onRetry={() => void refetch()}
      />
    )
  }

  const rows = tab === 'unread' ? data.notifications.filter((n) => !n.read) : data.notifications

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <PageHeader
        title={t('notifications.title')}
        subtitle={t('notifications.subtitle', { n: data.unreadCount })}
        action={
          <button
            type="button"
            disabled={data.unreadCount === 0}
            // INTEGRATION SEAM: mark all the provider's notifications read.
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink-muted transition-colors hover:bg-blush disabled:opacity-50"
          >
            <CheckCheck className="size-4" aria-hidden />
            {t('notifications.markAllRead')}
          </button>
        }
      />

      <SegmentedTabs
        value={tab}
        onChange={(v) => setTab(v as Tab)}
        items={[
          { value: 'all', label: t('notifications.tabs.all') },
          { value: 'unread', label: t('notifications.tabs.unread'), badge: data.unreadCount || undefined },
        ]}
      />

      <Card className="divide-y divide-line-soft/60 overflow-hidden">
        {rows.length === 0 ? (
          <EmptyState icon={<BellOff className="size-6" aria-hidden />} title={t('notifications.empty.title')} description={t('notifications.empty.description')} />
        ) : (
          rows.map((n) => <NotificationItem key={n.id} notification={n} />)
        )}
      </Card>
    </div>
  )
}
