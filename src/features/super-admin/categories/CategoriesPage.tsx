import { useState } from 'react'
import { Plus, Pencil, Trash2, Tag, LayoutGrid, ShoppingBag, Eye, Image as ImageIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/Card'
import { KpiCard } from '@/components/ui/KpiCard'
import { DataTable, type Column } from '@/components/ui/DataTable'
import { StatusBadge, type BadgeTone } from '@/components/ui/StatusBadge'
import { PageHeader } from '@/components/ui/PageHeader'
import { PageSkeleton } from '@/components/ui/PageSkeleton'
import { ErrorState } from '@/components/ui/ErrorState'
import { EmptyState } from '@/components/ui/EmptyState'
import { Pagination } from '@/components/ui/Pagination'
import { formatNumber } from '@/lib/format'
import { useCategories } from './hooks/useCategories'
import { CategoryFormModal } from './components/CategoryFormModal'
import type { CategoryRow, CategoryStatus } from './types'

const STATUS_TONE: Record<CategoryStatus, BadgeTone> = { active: 'success', draft: 'neutral' }

export function CategoriesPage() {
  const { t, i18n } = useTranslation('superAdmin')
  const { data, isPending, isError, refetch } = useCategories()
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<CategoryRow | null>(null)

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

  const n = (v: number) => formatNumber(v, i18n.language)
  const openCreate = () => {
    setEditing(null)
    setModalOpen(true)
  }
  const openEdit = (category: CategoryRow) => {
    setEditing(category)
    setModalOpen(true)
  }

  const columns: Column<CategoryRow>[] = [
    {
      key: 'icon',
      header: t('categories.cols.icon'),
      render: (c) =>
        c.imageUrl ? (
          <img src={c.imageUrl} alt="" className="size-11 rounded-xl object-cover" />
        ) : (
          <span className="flex size-11 items-center justify-center rounded-xl bg-mint/20 text-teal-ink">
            <ImageIcon className="size-5" aria-hidden />
          </span>
        ),
    },
    {
      key: 'name',
      header: t('categories.cols.name'),
      render: (c) => (
        <span className="flex flex-col">
          <span className="font-semibold text-ink">{c.nameEn}</span>
          <span className="text-sm text-ink-muted" dir="rtl">
            {c.nameAr}
          </span>
        </span>
      ),
    },
    {
      key: 'products',
      header: t('categories.cols.products'),
      render: (c) => (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blush px-3 py-1 text-xs font-bold text-ink-muted">
          <Tag className="size-3.5" aria-hidden />
          {t('categories.productCount', { n: n(c.productCount) })}
        </span>
      ),
    },
    {
      key: 'status',
      header: t('categories.cols.status'),
      render: (c) => (
        <StatusBadge tone={STATUS_TONE[c.status]}>
          <span className="me-1.5 inline-block size-1.5 rounded-full bg-current" aria-hidden />
          {t(`categories.status.${c.status}`)}
        </StatusBadge>
      ),
    },
    {
      key: 'actions',
      header: t('categories.cols.actions'),
      align: 'end',
      render: (c) => (
        <span className="flex items-center justify-end gap-1">
          <button type="button" aria-label={t('common.edit')} onClick={() => openEdit(c)} className="flex size-9 items-center justify-center rounded-full text-brand transition-colors hover:bg-blush">
            <Pencil className="size-4" aria-hidden />
          </button>
          <button type="button" aria-label={t('common.delete')} className="flex size-9 items-center justify-center rounded-full text-brand transition-colors hover:bg-blush">
            <Trash2 className="size-4" aria-hidden />
          </button>
        </span>
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={t('categories.title')}
        subtitle={t('categories.subtitle')}
        action={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-button transition-colors hover:bg-brand/90"
          >
            <Plus className="size-4" aria-hidden />
            {t('categories.addNew')}
          </button>
        }
      />

      <section className="grid grid-cols-1 gap-6 sm:grid-cols-3" aria-label={t('categories.statsLabel')}>
        <KpiCard icon={<LayoutGrid className="size-5" aria-hidden />} iconClassName="bg-mint/30 text-teal-ink" label={t('categories.stats.totalCategories')} value={n(data.stats.totalCategories)} />
        <KpiCard icon={<ShoppingBag className="size-5" aria-hidden />} iconClassName="bg-primary/20 text-primary" label={t('categories.stats.totalProducts')} value={n(data.stats.totalProducts)} />
        <KpiCard icon={<Eye className="size-5" aria-hidden />} iconClassName="bg-warning/20 text-warning-ink" label={t('categories.stats.activeDisplays')} value={n(data.stats.activeDisplays)} />
      </section>

      <Card className="overflow-hidden">
        <DataTable
          columns={columns}
          rows={data.categories}
          getRowId={(c) => c.id}
          empty={<EmptyState title={t('categories.empty.title')} description={t('categories.empty.description')} />}
        />
        <Pagination
          summary={t('categories.pagination', { from: 1, to: data.categories.length, total: n(data.totalCount) })}
          totalPages={Math.max(1, Math.ceil(data.totalCount / 4))}
          current={1}
          prevLabel={t('common.prev')}
          nextLabel={t('common.next')}
        />
      </Card>

      <CategoryFormModal open={modalOpen} onClose={() => setModalOpen(false)} category={editing} />
    </div>
  )
}
