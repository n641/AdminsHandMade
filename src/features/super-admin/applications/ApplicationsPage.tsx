import { useState } from 'react'
import { Clock, Users, TrendingUp } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { KpiCard } from '@/components/ui/KpiCard'
import { SegmentedTabs } from '@/components/ui/SegmentedTabs'
import { PageHeader } from '@/components/ui/PageHeader'
import { PageSkeleton } from '@/components/ui/PageSkeleton'
import { ErrorState } from '@/components/ui/ErrorState'
import { EmptyState } from '@/components/ui/EmptyState'
import { Pagination } from '@/components/ui/Pagination'
import { formatNumber } from '@/lib/format'
import { useApplications } from './hooks/useApplications'
import { ApplicationCard } from './components/ApplicationCard'

export function ApplicationsPage() {
  const { t, i18n } = useTranslation('superAdmin')
  const { data, isPending, isError, refetch } = useApplications()
  const [tab, setTab] = useState('pending')

  if (isPending) return <PageSkeleton stats={4} />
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

  const n = (v: number) => formatNumber(v, i18n.language)

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={t('applications.title')}
        subtitle={t('applications.subtitle')}
        action={
          <SegmentedTabs
            value={tab}
            onChange={setTab}
            items={[
              { value: 'pending', label: t('applications.tabs.pending'), badge: data.counts.pending },
              { value: 'approved', label: t('applications.tabs.approved') },
              { value: 'rejected', label: t('applications.tabs.rejected') },
            ]}
          />
        }
      />

      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4" aria-label={t('applications.statsLabel')}>
        <KpiCard icon={<Clock className="size-5" aria-hidden />} iconClassName="bg-primary/20 text-primary" label={t('applications.stats.awaiting')} value={n(data.stats.awaitingReview)} />
        <KpiCard icon={<Users className="size-5" aria-hidden />} iconClassName="bg-mint/30 text-teal-ink" label={t('applications.stats.activePartners')} value={n(data.stats.activePartners)} />
        <KpiCard icon={<TrendingUp className="size-5" aria-hidden />} iconClassName="bg-warning/20 text-warning-ink" label={t('applications.stats.growth')} value={`${data.stats.growthMoMPct}%`} />
        <KpiCard icon={<Clock className="size-5" aria-hidden />} iconClassName="bg-blush text-ink-muted" label={t('applications.stats.avgResponse')} value={t('applications.stats.days', { n: data.stats.avgResponseDays })} />
      </section>

      {tab === 'pending' && data.pending.length > 0 ? (
        <div className="flex flex-col gap-6">
          {data.pending.map((application) => (
            <ApplicationCard key={application.id} application={application} />
          ))}
          <Pagination
            summary={t('applications.pagination', { from: 1, to: data.pending.length, total: n(data.counts.pending) })}
            totalPages={Math.max(1, Math.ceil(data.counts.pending / 10))}
            current={1}
            prevLabel={t('common.prev')}
            nextLabel={t('common.next')}
          />
        </div>
      ) : (
        <EmptyState title={t('applications.empty.title')} description={t('applications.empty.description')} />
      )}
    </div>
  )
}
