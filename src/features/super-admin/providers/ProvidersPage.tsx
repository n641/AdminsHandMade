import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Filter, Download, Store, BadgeCheck, Clock, TrendingUp, ExternalLink, Power } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/Card'
import { KpiCard } from '@/components/ui/KpiCard'
import { DataTable, type Column } from '@/components/ui/DataTable'
import { StatusBadge, type BadgeTone } from '@/components/ui/StatusBadge'
import { SegmentedTabs } from '@/components/ui/SegmentedTabs'
import { Avatar } from '@/components/ui/Avatar'
import { Pagination } from '@/components/ui/Pagination'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageHeader } from '@/components/ui/PageHeader'
import { PageSkeleton } from '@/components/ui/PageSkeleton'
import { ErrorState } from '@/components/ui/ErrorState'
import { formatNumber } from '@/lib/format'
import { useProviders } from './hooks/useProviders'
import type { ProviderRow, ProviderStatus } from './types'

const STATUS_TONE: Record<ProviderStatus, BadgeTone> = {
  active: 'success',
  inactive: 'danger',
  pending: 'warning',
}

export function ProvidersPage() {
  const { t, i18n } = useTranslation('superAdmin')
  const { data, isPending, isError, refetch } = useProviders()
  const [tab, setTab] = useState('all')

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

  const columns: Column<ProviderRow>[] = [
    {
      key: 'store',
      header: t('providers.cols.store'),
      render: (p) => (
        <span className="flex items-center gap-3">
          <Avatar name={p.storeName} src={p.logoUrl} className="bg-mint/30 text-teal-ink ring-2 ring-line-soft" />
          <span className="flex flex-col">
            <span className="font-semibold text-ink">{p.storeName}</span>
            <span className="text-xs text-ink-muted">{t('providers.idPrefix', { code: p.code })}</span>
          </span>
        </span>
      ),
    },
    { key: 'owner', header: t('providers.cols.owner'), render: (p) => p.ownerName },
    {
      key: 'category',
      header: t('providers.cols.category'),
      render: (p) => <StatusBadge tone="warning">{p.category}</StatusBadge>,
    },
    {
      key: 'products',
      header: t('providers.cols.products'),
      render: (p) => <span className="font-bold text-ink">{n(p.productCount)}</span>,
    },
    {
      key: 'status',
      header: t('providers.cols.status'),
      render: (p) => (
        <StatusBadge tone={STATUS_TONE[p.status]}>
          <span className="me-1.5 inline-block size-1.5 rounded-full bg-current" aria-hidden />
          {t(`providers.status.${p.status}`)}
        </StatusBadge>
      ),
    },
    {
      key: 'actions',
      header: t('providers.cols.actions'),
      align: 'end',
      render: (p) => (
        <span className="flex items-center justify-end gap-1">
          <button
            type="button"
            aria-label={t('providers.actions.openStore')}
            className="flex size-9 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-blush"
          >
            <ExternalLink className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            aria-label={p.status === 'active' ? t('providers.actions.deactivate') : t('providers.actions.activate')}
            className={cnPower(p.status)}
          >
            <Power className="size-4" aria-hidden />
          </button>
        </span>
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={t('providers.title')}
        subtitle={t('providers.subtitle')}
        action={
          <Link
            to="/admin/providers/new"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-button transition-colors hover:bg-brand/90"
          >
            <Plus className="size-4" aria-hidden />
            {t('providers.create')}
          </Link>
        }
      />

      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4" aria-label={t('providers.statsLabel')}>
        <KpiCard icon={<Store className="size-5" aria-hidden />} iconClassName="bg-mint/30 text-teal-ink" label={t('providers.stats.total')} value={n(data.stats.total)} />
        <KpiCard icon={<BadgeCheck className="size-5" aria-hidden />} iconClassName="bg-warning/20 text-warning-ink" label={t('providers.stats.activeNow')} value={n(data.stats.activeNow)} />
        <KpiCard icon={<Clock className="size-5" aria-hidden />} iconClassName="bg-primary/20 text-primary" label={t('providers.stats.pendingReview')} value={n(data.stats.pendingReview)} />
        <KpiCard icon={<TrendingUp className="size-5" aria-hidden />} iconClassName="bg-blush text-ink-muted" label={t('providers.stats.newThisMonth')} value={`+${data.stats.newThisMonthPct}%`} />
      </section>

      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-soft p-4">
          <SegmentedTabs
            value={tab}
            onChange={setTab}
            items={[
              { value: 'all', label: t('providers.tabs.all') },
              { value: 'artisan', label: t('providers.tabs.artisan') },
              { value: 'workshops', label: t('providers.tabs.workshops') },
            ]}
          />
          <div className="flex items-center gap-2">
            <button type="button" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink-muted transition-colors hover:bg-blush">
              <Filter className="size-4" aria-hidden />
              {t('common.filters')}
            </button>
            <button type="button" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink-muted transition-colors hover:bg-blush">
              <Download className="size-4" aria-hidden />
              {t('common.export')}
            </button>
          </div>
        </div>

        <DataTable
          columns={columns}
          rows={data.providers}
          getRowId={(p) => p.id}
          empty={<EmptyState title={t('providers.empty.title')} description={t('providers.empty.description')} />}
        />

        <Pagination
          summary={t('providers.pagination', { from: 1, to: data.providers.length, total: n(data.totalCount) })}
          totalPages={Math.ceil(data.totalCount / 10)}
          current={1}
          prevLabel={t('common.prev')}
          nextLabel={t('common.next')}
        />
      </Card>
    </div>
  )
}

function cnPower(status: ProviderStatus): string {
  return status === 'active'
    ? 'flex size-9 items-center justify-center rounded-full text-positive transition-colors hover:bg-blush'
    : 'flex size-9 items-center justify-center rounded-full text-urgent transition-colors hover:bg-blush'
}
