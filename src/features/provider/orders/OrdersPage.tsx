import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Filter, Download } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/Card'
import { DataTable, type Column } from '@/components/ui/DataTable'
import { StatusBadge, type BadgeTone } from '@/components/ui/StatusBadge'
import { SegmentedTabs } from '@/components/ui/SegmentedTabs'
import { Select } from '@/components/ui/Select'
import { Avatar } from '@/components/ui/Avatar'
import { Pagination } from '@/components/ui/Pagination'
import { EmptyState } from '@/components/ui/EmptyState'
import { IconButton } from '@/components/ui/IconButton'
import { PageSkeleton } from '@/components/ui/PageSkeleton'
import { ErrorState } from '@/components/ui/ErrorState'
import { formatDate, formatNumber } from '@/lib/format'
import { useProviderOrders } from './hooks/useProviderOrders'
import { OrderActionDialog, type OrderAction } from './components/OrderActionDialog'
import type { OrderRow, OrderStatus, PaymentMethod } from './types'

const STATUS_TONE: Record<OrderStatus, BadgeTone> = {
  pending: 'warning',
  confirmed: 'success',
  shipped: 'info',
  completed: 'success',
  rejected: 'danger',
}

const TABS: Array<'all' | OrderStatus> = ['all', 'pending', 'confirmed', 'shipped', 'completed']

export function OrdersPage() {
  const { t, i18n } = useTranslation('provider')
  const { data, isPending, isError, refetch } = useProviderOrders()
  const [tab, setTab] = useState<'all' | OrderStatus>('all')
  const [payment, setPayment] = useState('')
  const [dialog, setDialog] = useState<{ action: OrderAction; order: OrderRow } | null>(null)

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

  const rows = data.orders.filter(
    (o) => (tab === 'all' || o.status === tab) && (payment === '' || o.paymentMethod === payment),
  )

  const paymentOptions = [
    { value: '', label: t('orders.filters.allPayments') },
    ...(['transfer', 'cod'] as PaymentMethod[]).map((m) => ({ value: m, label: t(`orders.payment.${m}`) })),
  ]

  const columns: Column<OrderRow>[] = [
    { key: 'ref', header: t('orders.cols.id'), render: (o) => <span className="font-semibold text-ink">{o.ref}</span> },
    { key: 'date', header: t('orders.cols.date'), render: (o) => <span className="text-ink-muted">{formatDate(o.placedAt, i18n.language)}</span> },
    {
      key: 'buyer',
      header: t('orders.cols.buyer'),
      render: (o) => (
        <span className="flex items-center gap-2">
          <Avatar name={o.buyerName} className="size-8 bg-mint/30 text-teal-ink" />
          <span className="text-ink">{o.buyerName}</span>
        </span>
      ),
    },
    { key: 'items', header: t('orders.cols.items'), render: (o) => t('orders.itemCount', { n: o.itemCount }) },
    {
      key: 'total',
      header: t('orders.cols.total'),
      render: (o) => <span className="font-bold text-brand">{t('orders.amount', { amount: formatNumber(o.total, i18n.language) })}</span>,
    },
    {
      key: 'status',
      header: t('orders.cols.status'),
      render: (o) => (
        <StatusBadge tone={STATUS_TONE[o.status]}>
          <span className="me-1.5 inline-block size-1.5 rounded-full bg-current" aria-hidden />
          {t(`orders.status.${o.status}`)}
        </StatusBadge>
      ),
    },
    {
      key: 'actions',
      header: t('orders.cols.actions'),
      align: 'end',
      render: (o) =>
        o.status === 'pending' ? (
          <span className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setDialog({ action: 'confirm', order: o })}
              className="rounded-full bg-teal px-4 py-1.5 text-sm font-bold text-white transition-colors hover:bg-teal/90"
            >
              {t('orders.confirm')}
            </button>
            <button
              type="button"
              onClick={() => setDialog({ action: 'reject', order: o })}
              className="rounded-full border border-brand px-4 py-1.5 text-sm font-bold text-brand transition-colors hover:bg-brand/5"
            >
              {t('orders.reject')}
            </button>
          </span>
        ) : (
          <Link
            to={`/provider/orders/${o.id}`}
            className="inline-block rounded-full border border-line px-4 py-1.5 text-sm font-semibold text-ink-muted transition-colors hover:bg-blush"
          >
            {t('orders.viewDetails')}
          </Link>
        ),
    },
  ]

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-ink">{t('orders.title')}</h1>
          <p className="text-ink-muted">
            {t('orders.subtitlePrefix')}{' '}
            <span className="font-bold text-brand">{t('orders.subtitleCount', { count: formatNumber(data.activeCount, i18n.language) })}</span>{' '}
            {t('orders.subtitleSuffix')}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <IconButton label={t('common.filters')} className="size-10 rounded-xl border border-line">
            <Filter className="size-4" aria-hidden />
          </IconButton>
          <IconButton label={t('common.export')} className="size-10 rounded-xl border border-line">
            <Download className="size-4" aria-hidden />
          </IconButton>
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-soft p-4">
          <SegmentedTabs
            value={tab}
            onChange={(v) => setTab(v as 'all' | OrderStatus)}
            items={TABS.map((value) => ({ value, label: t(`orders.tabs.${value}`) }))}
          />
          <Select label={t('orders.filters.paymentLabel')} options={paymentOptions} value={payment} onChange={(e) => setPayment(e.target.value)} className="w-48" />
        </div>

        <DataTable
          columns={columns}
          rows={rows}
          getRowId={(o) => o.id}
          minWidthClassName="min-w-[820px]"
          empty={<EmptyState title={t('orders.empty.title')} description={t('orders.empty.description')} />}
        />

        <Pagination
          summary={t('orders.pagination', { from: rows.length ? 1 : 0, to: rows.length, total: formatNumber(data.totalCount, i18n.language) })}
          totalPages={Math.max(1, Math.ceil(data.totalCount / 10))}
          current={1}
          prevLabel={t('common.prev')}
          nextLabel={t('common.next')}
        />
      </Card>

      {dialog && <OrderActionDialog action={dialog.action} order={dialog.order} onClose={() => setDialog(null)} />}
    </div>
  )
}
