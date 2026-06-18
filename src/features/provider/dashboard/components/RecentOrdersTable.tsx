import { Eye, ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/Card'
import { DataTable, type Column } from '@/components/ui/DataTable'
import { StatusBadge, type BadgeTone } from '@/components/ui/StatusBadge'
import { Avatar } from '@/components/ui/Avatar'
import { formatNumber } from '@/lib/format'
import type { ProviderOrderRow, ProviderOrderStatus } from '../types'

const STATUS_TONE: Record<ProviderOrderStatus, BadgeTone> = {
  pending: 'warning',
  paid: 'success',
  shipped: 'neutral',
}

/** "Recent Orders" table (Figma 3:4321). */
export function RecentOrdersTable({ orders }: { orders: ProviderOrderRow[] }) {
  const { t, i18n } = useTranslation('provider')

  const columns: Column<ProviderOrderRow>[] = [
    {
      key: 'ref',
      header: t('dashboard.orders.cols.id'),
      render: (o) => <span className="font-semibold text-ink">{o.ref}</span>,
    },
    {
      key: 'customer',
      header: t('dashboard.orders.cols.customer'),
      render: (o) => (
        <span className="flex items-center gap-2">
          <Avatar name={o.customerName} className="size-8 bg-mint/30 text-teal-ink" />
          <span className="text-ink">{o.customerName}</span>
        </span>
      ),
    },
    {
      key: 'amount',
      header: t('dashboard.orders.cols.amount'),
      render: (o) => t('dashboard.price', { amount: formatNumber(o.amount, i18n.language) }),
    },
    {
      key: 'status',
      header: t('dashboard.orders.cols.status'),
      render: (o) => <StatusBadge tone={STATUS_TONE[o.status]}>{t(`dashboard.orders.status.${o.status}`)}</StatusBadge>,
    },
    {
      key: 'action',
      header: t('dashboard.orders.cols.action'),
      align: 'end',
      render: (o) => (
        <button
          type="button"
          aria-label={t('dashboard.orders.view', { ref: o.ref })}
          className="flex size-9 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-blush hover:text-brand"
        >
          <Eye className="size-4" aria-hidden />
        </button>
      ),
    },
  ]

  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between border-b border-line-soft px-6 py-5">
        <h3 className="text-xl font-semibold text-ink">{t('dashboard.recentOrders')}</h3>
        <button type="button" className="text-sm font-semibold text-brand hover:underline">
          {t('dashboard.downloadCsv')}
        </button>
      </div>
      <DataTable columns={columns} rows={orders} getRowId={(o) => o.id} minWidthClassName="min-w-[560px]" />
      <div className="border-t border-line-soft/60 bg-blush/30 py-4 text-center">
        <button type="button" className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
          {t('dashboard.viewAllOrders')}
          <ChevronRight className="size-4 rtl:rotate-180" aria-hidden />
        </button>
      </div>
    </Card>
  )
}
