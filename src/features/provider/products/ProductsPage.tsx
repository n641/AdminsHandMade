import { Link } from 'react-router-dom'
import { Plus, Pencil, Trash2, Image as ImageIcon } from 'lucide-react'
// edit links to the shared product form in edit mode
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/cn'
import { Card } from '@/components/ui/Card'
import { DataTable, type Column } from '@/components/ui/DataTable'
import { StatusBadge, type BadgeTone } from '@/components/ui/StatusBadge'
import { SearchInput } from '@/components/ui/SearchInput'
import { Select } from '@/components/ui/Select'
import { Pagination } from '@/components/ui/Pagination'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageHeader } from '@/components/ui/PageHeader'
import { PageSkeleton } from '@/components/ui/PageSkeleton'
import { ErrorState } from '@/components/ui/ErrorState'
import { formatMoney, formatNumber } from '@/lib/format'
import { useProducts } from './hooks/useProducts'
import type { ProductRow, ProductStatus } from './types'

const STATUS_TONE: Record<ProductStatus, BadgeTone> = {
  active: 'success',
  out_of_stock: 'warning',
  draft: 'neutral',
}

export function ProductsPage() {
  const { t, i18n } = useTranslation('provider')
  const { data, isPending, isError, refetch } = useProducts()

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

  const categoryOptions = [
    { value: '', label: t('products.filters.allCategories') },
    ...['Ceramics', 'Textiles', 'Accessories'].map((c) => ({ value: c, label: c })),
  ]
  const statusOptions = [
    { value: '', label: t('products.filters.allStatuses') },
    ...(['active', 'out_of_stock', 'draft'] as ProductStatus[]).map((s) => ({ value: s, label: t(`products.status.${s}`) })),
  ]

  const columns: Column<ProductRow>[] = [
    {
      key: 'image',
      header: t('products.cols.image'),
      render: (p) =>
        p.imageUrl ? (
          <img src={p.imageUrl} alt="" className="size-12 rounded-xl object-cover" />
        ) : (
          <span className="flex size-12 items-center justify-center rounded-xl bg-blush text-ink-muted/50">
            <ImageIcon className="size-5" aria-hidden />
          </span>
        ),
    },
    { key: 'name', header: t('products.cols.name'), render: (p) => <span className="font-semibold text-ink">{p.name}</span> },
    { key: 'category', header: t('products.cols.category'), render: (p) => p.category },
    {
      key: 'type',
      header: t('products.cols.type'),
      render: (p) => (
        <StatusBadge tone={p.type === 'variant' ? 'success' : 'neutral'} className="uppercase">
          {t(`products.type.${p.type}`)}
        </StatusBadge>
      ),
    },
    {
      key: 'price',
      header: t('products.cols.price'),
      render: (p) => <span className="font-semibold text-brand">{formatMoney(p.price, i18n.language)}</span>,
    },
    { key: 'stock', header: t('products.cols.stock'), render: (p) => formatNumber(p.stock, i18n.language) },
    {
      key: 'status',
      header: t('products.cols.status'),
      render: (p) => <StatusBadge tone={STATUS_TONE[p.status]}>{t(`products.status.${p.status}`)}</StatusBadge>,
    },
    {
      key: 'actions',
      header: t('products.cols.actions'),
      align: 'end',
      render: (p) => (
        <span className="flex items-center justify-end gap-1">
          <Link to={`/provider/products/${p.id}/edit`} aria-label={t('products.actions.edit', { name: p.name })} className="flex size-9 items-center justify-center rounded-full text-teal transition-colors hover:bg-blush">
            <Pencil className="size-4" aria-hidden />
          </Link>
          <button type="button" aria-label={t('products.actions.delete', { name: p.name })} className="flex size-9 items-center justify-center rounded-full text-brand transition-colors hover:bg-blush">
            <Trash2 className="size-4" aria-hidden />
          </button>
        </span>
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={t('products.title')}
        subtitle={t('products.subtitle', { total: formatNumber(data.totalCount, i18n.language) })}
        action={
          <Link
            to="/provider/products/new"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-button transition-colors hover:bg-brand/90"
          >
            <Plus className="size-4" aria-hidden />
            {t('products.add')}
          </Link>
        }
      />

      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-line-soft p-4">
          <SearchInput label={t('products.filters.search')} placeholder={t('products.filters.searchPlaceholder')} className="min-w-[220px] flex-1" />
          <Select label={t('products.filters.categoryLabel')} options={categoryOptions} defaultValue="" className="w-44" />
          <Select label={t('products.filters.statusLabel')} options={statusOptions} defaultValue="" className="w-40" />
        </div>

        <DataTable
          columns={columns}
          rows={data.products}
          getRowId={(p) => p.id}
          empty={<EmptyState title={t('products.empty.title')} description={t('products.empty.description')} />}
        />

        <Pagination
          summary={t('products.pagination', { from: 1, to: data.products.length, total: formatNumber(data.totalCount, i18n.language) })}
          totalPages={Math.max(1, Math.ceil(data.totalCount / 10))}
          current={1}
          prevLabel={t('common.prev')}
          nextLabel={t('common.next')}
        />
      </Card>

      <section className="grid grid-cols-1 gap-6 sm:grid-cols-3" aria-label={t('products.statsLabel')}>
        <StatTile className="border-warning/30 bg-warning/10" value={t('products.stats.stockAlertValue', { n: data.stats.stockAlertCount })} label={t('products.stats.stockAlert')} valueClassName="text-warning-ink" />
        <StatTile className="border-teal/30 bg-mint/15" value={t('products.stats.performanceValue', { pct: data.stats.performanceChangePct })} label={t('products.stats.performance')} valueClassName="text-teal-ink" />
        <StatTile className="border-dashed border-line bg-canvas" value={t('products.stats.newOrdersValue', { n: data.stats.newOrders })} label={t('products.stats.newOrders')} valueClassName="text-ink" />
      </section>
    </div>
  )
}

function StatTile({
  label,
  value,
  className,
  valueClassName,
}: {
  label: string
  value: string
  className?: string
  valueClassName?: string
}) {
  return (
    <div className={cn('rounded-panel border p-5', className)}>
      <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">{label}</p>
      <p className={cn('mt-1 text-xl font-bold', valueClassName)}>{value}</p>
    </div>
  )
}
