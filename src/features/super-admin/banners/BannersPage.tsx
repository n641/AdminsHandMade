import { useState } from 'react'
import { Plus, Pencil, Trash2, GripVertical, Lightbulb, Sparkles, Settings, Image as ImageIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/Card'
import { DataTable, type Column } from '@/components/ui/DataTable'
import { Toggle } from '@/components/ui/Toggle'
import { PageHeader } from '@/components/ui/PageHeader'
import { PageSkeleton } from '@/components/ui/PageSkeleton'
import { ErrorState } from '@/components/ui/ErrorState'
import { EmptyState } from '@/components/ui/EmptyState'
import { Pagination } from '@/components/ui/Pagination'
import { formatNumber } from '@/lib/format'
import { useBanners } from './hooks/useBanners'
import { BannerFormModal } from './components/BannerFormModal'
import type { BannerRow } from './types'

export function BannersPage() {
  const { t, i18n } = useTranslation('superAdmin')
  const { data, isPending, isError, refetch } = useBanners()
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<BannerRow | null>(null)
  const [activeOverrides, setActiveOverrides] = useState<Record<string, boolean>>({})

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

  const isActive = (b: BannerRow) => activeOverrides[b.id] ?? b.active
  const toggle = (b: BannerRow) => setActiveOverrides((m) => ({ ...m, [b.id]: !isActive(b) }))
  const openCreate = () => {
    setEditing(null)
    setModalOpen(true)
  }
  const openEdit = (b: BannerRow) => {
    setEditing(b)
    setModalOpen(true)
  }

  const columns: Column<BannerRow>[] = [
    {
      key: 'order',
      header: t('banners.cols.order'),
      render: (b) => (
        <span className="flex items-center gap-2">
          <GripVertical className="size-4 text-ink-muted/50" aria-hidden />
          <span className="flex size-7 items-center justify-center rounded-lg bg-blush text-sm font-bold text-brand">{b.order}</span>
        </span>
      ),
    },
    {
      key: 'details',
      header: t('banners.cols.details'),
      render: (b) => (
        <span className="flex items-center gap-3">
          {b.imageUrl ? (
            <img src={b.imageUrl} alt="" className="h-12 w-20 rounded-xl object-cover" />
          ) : (
            <span className="flex h-12 w-20 items-center justify-center rounded-xl bg-blush text-ink-muted/50">
              <ImageIcon className="size-5" aria-hidden />
            </span>
          )}
          <span className="flex flex-col">
            <span className="font-semibold text-ink">{b.title}</span>
            <span className="text-sm text-ink-muted/70">{b.subtitle}</span>
          </span>
        </span>
      ),
    },
    {
      key: 'destination',
      header: t('banners.cols.destination'),
      render: (b) => (
        <code className="rounded-lg bg-blush px-2 py-1 font-mono text-xs font-semibold text-brand">{b.destination}</code>
      ),
    },
    {
      key: 'status',
      header: t('banners.cols.status'),
      align: 'center',
      render: (b) => (
        <span className="flex justify-center">
          <Toggle checked={isActive(b)} onChange={() => toggle(b)} label={t('banners.toggleLabel', { title: b.title })} />
        </span>
      ),
    },
    {
      key: 'actions',
      header: t('banners.cols.actions'),
      align: 'end',
      render: (b) => (
        <span className="flex items-center justify-end gap-1">
          <button type="button" aria-label={t('common.edit')} onClick={() => openEdit(b)} className="flex size-9 items-center justify-center rounded-full text-brand transition-colors hover:bg-blush">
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
        title={t('banners.title')}
        subtitle={t('banners.subtitle')}
        action={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-ink shadow-button transition-colors hover:bg-primary/90"
          >
            <Plus className="size-4" aria-hidden />
            {t('banners.addNew')}
          </button>
        }
      />

      <Card className="overflow-hidden">
        <DataTable
          columns={columns}
          rows={data.banners}
          getRowId={(b) => b.id}
          rowClassName={(b) => (isActive(b) ? '' : 'opacity-60')}
          empty={<EmptyState title={t('banners.empty.title')} description={t('banners.empty.description')} />}
        />
        <Pagination
          summary={t('banners.pagination', { shown: data.banners.length, total: formatNumber(data.totalCount, i18n.language) })}
          totalPages={Math.max(1, Math.ceil(data.totalCount / 3))}
          current={1}
          prevLabel={t('common.prev')}
          nextLabel={t('common.next')}
        />
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="border-2 border-dashed border-teal/40 bg-mint/10 p-6 lg:col-span-2">
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-teal/15 text-teal">
              <Lightbulb className="size-5" aria-hidden />
            </span>
            <div>
              <p className="font-bold text-ink">{t('banners.tip.title')}</p>
              <p className="text-sm text-ink-muted">{t('banners.tip.body')}</p>
            </div>
          </div>
        </Card>
        <Card className="border-2 border-dashed border-primary/40 bg-primary/5 p-6">
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
              <Sparkles className="size-5" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-bold text-ink">{t('banners.rotation.title')}</p>
              <div className="mt-2 flex items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-sm shadow-card-sm">
                <span className="font-bold text-ink">{t('banners.rotation.seconds', { n: data.rotationIntervalSeconds })}</span>
                <span className="text-ink-muted">{t('banners.rotation.interval')}</span>
                <Settings className="ms-auto size-4 text-ink-muted/60" aria-hidden />
              </div>
            </div>
          </div>
        </Card>
      </div>

      <BannerFormModal open={modalOpen} onClose={() => setModalOpen(false)} banner={editing} />
    </div>
  )
}
