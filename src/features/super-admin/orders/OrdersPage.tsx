import { Download, ChevronRight, TrendingUp, ShieldCheck, Clock } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/Card'
import { KpiCard } from '@/components/ui/KpiCard'
import { DataTable, type Column } from '@/components/ui/DataTable'
import { StatusBadge, type BadgeTone } from '@/components/ui/StatusBadge'
import { SearchInput } from '@/components/ui/SearchInput'
import { Select } from '@/components/ui/Select'
import { Avatar } from '@/components/ui/Avatar'
import { Pagination } from '@/components/ui/Pagination'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageHeader } from '@/components/ui/PageHeader'
import { PageSkeleton } from '@/components/ui/PageSkeleton'
import { ErrorState } from '@/components/ui/ErrorState'
import { formatDate, formatNumber } from '@/lib/format'
import { useOrders } from './hooks/useOrders'
import type { OrderRow, OrderStatus } from './types'

const STATUS_TONE: Record<OrderStatus, BadgeTone> = {
  pending: 'warning',
  verified: 'info',
  completed: 'success',
  rejected: 'danger',
}

export function OrdersPage() {
  const { t, i18n } = useTranslation('superAdmin')
  const { data, isPending, isError, refetch } = useOrders()

  if (isPending) return <PageSkeleton stats={3} />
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

  const money = (value: number) => `${formatNumber(value, i18n.language)} ${t('units.egp')}`

  const statusOptions = [
    { value: '', label: t('orders.filters.allStatuses') },
    ...(['pending', 'verified', 'completed', 'rejected'] as OrderStatus[]).map((s) => ({
      value: s,
      label: t(`orders.status.${s}`),
    })),
  ]

  const columns: Column<OrderRow>[] = [
    {
      key: 'ref',
      header: t('orders.cols.ref'),
      render: (o) => <span className="font-semibold text-ink">{o.ref}</span>,
    },
    { key: 'date', header: t('orders.cols.date'), render: (o) => formatDate(o.placedAt, i18n.language) },
    { key: 'buyer', header: t('orders.cols.buyer'), render: (o) => o.buyerName },
    {
      key: 'provider',
      header: t('orders.cols.provider'),
      render: (o) => (
        <span className="flex items-center gap-2">
          <Avatar name={o.providerName} className="size-8 bg-mint/30 text-teal-ink" />
          <span className="text-ink">{o.providerName}</span>
        </span>
      ),
    },
    {
      key: 'total',
      header: t('orders.cols.total'),
      render: (o) => <span className="font-bold text-brand">{money(o.total)}</span>,
    },
    {
      key: 'status',
      header: t('orders.cols.status'),
      render: (o) => <StatusBadge tone={STATUS_TONE[o.status]}>{t(`orders.status.${o.status}`)}</StatusBadge>,
    },
    {
      key: 'actions',
      header: t('orders.cols.actions'),
      align: 'end',
      render: () => (
        <button type="button" className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
          {t('orders.viewDetails')}
          <ChevronRight className="size-4 rtl:rotate-180" aria-hidden />
        </button>
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={t('orders.title')}
        subtitle={t('orders.subtitle')}
        action={
          <div className="flex items-center gap-3 rounded-full bg-blush px-5 py-2">
            <span className="text-xl font-bold text-brand">{formatNumber(data.stats.totalOrders, i18n.language)}</span>
            <span className="text-sm font-semibold text-ink-muted">{t('orders.totalOrders')}</span>
          </div>
        }
      />

      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-line-soft p-4">
          <SearchInput label={t('orders.filters.search')} placeholder={t('orders.filters.searchPlaceholder')} className="min-w-[220px] flex-1" />
          <Select label={t('orders.filters.statusLabel')} options={statusOptions} defaultValue="" className="w-44" />
          <button type="button" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink-muted transition-colors hover:bg-blush">
            <Download className="size-4" aria-hidden />
            {t('orders.exportCsv')}
          </button>
        </div>

        <DataTable
          columns={columns}
          rows={data.orders}
          getRowId={(o) => o.id}
          empty={<EmptyState title={t('orders.empty.title')} description={t('orders.empty.description')} />}
        />

        <Pagination
          summary={t('orders.pagination', {
            from: 1,
            to: data.orders.length,
            total: formatNumber(data.totalCount, i18n.language),
          })}
          totalPages={12}
          current={1}
          prevLabel={t('common.prev')}
          nextLabel={t('common.next')}
        />
      </Card>

      <section className="grid grid-cols-1 gap-6 sm:grid-cols-3" aria-label={t('orders.statsLabel')}>
        <KpiCard
          icon={<TrendingUp className="size-5" aria-hidden />}
          iconClassName="bg-mint/30 text-teal-ink"
          label={t('orders.stats.avgValue')}
          value={money(data.stats.avgOrderValue)}
          hint={{ icon: <TrendingUp className="size-3.5" aria-hidden />, text: t('orders.stats.avgValueTrend', { pct: data.stats.avgOrderChangePct }), tone: 'positive' }}
        />
        <KpiCard
          icon={<ShieldCheck className="size-5" aria-hidden />}
          iconClassName="bg-mint/30 text-teal-ink"
          label={t('orders.stats.verificationRate')}
          value={`${formatNumber(data.stats.verificationRate, i18n.language)}%`}
          hint={{ text: t('orders.stats.verificationHint'), tone: 'positive' }}
        />
        <KpiCard
          icon={<Clock className="size-5" aria-hidden />}
          iconClassName="bg-warning/20 text-warning-ink"
          label={t('orders.stats.pendingProcessing')}
          value={`${data.stats.pendingProcessing} ${t('orders.stats.ordersUnit')}`}
          hint={{ text: t('orders.stats.pendingHint', { n: data.stats.pendingActionRequired }), tone: 'danger' }}
        />
      </section>
    </div>
  )
}
