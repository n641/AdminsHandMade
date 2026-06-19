import { useMemo, useState } from 'react'
import { Star } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { SearchInput } from '@/components/ui/SearchInput'
import { Select } from '@/components/ui/Select'
import { SegmentedTabs } from '@/components/ui/SegmentedTabs'
import { Pagination } from '@/components/ui/Pagination'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageSkeleton } from '@/components/ui/PageSkeleton'
import { ErrorState } from '@/components/ui/ErrorState'
import { formatNumber } from '@/lib/format'
import { useReviews } from './hooks/useReviews'
import { ReviewCard } from './components/ReviewCard'
import { FlagDialog } from './components/FlagDialog'
import type { Review } from './types'

type Tab = 'all' | 'awaiting' | 'flagged'

export function ReviewsPage() {
  const { t, i18n } = useTranslation('provider')
  const { data, isPending, isError, refetch } = useReviews()
  const [tab, setTab] = useState<Tab>('all')
  const [rating, setRating] = useState('')
  const [flagging, setFlagging] = useState<Review | null>(null)

  const filtered = useMemo(() => {
    if (!data) return []
    return data.reviews.filter((r) => {
      if (tab === 'awaiting' && r.replied) return false
      if (tab === 'flagged' && r.status !== 'flagged') return false
      if (rating && r.rating !== Number(rating)) return false
      return true
    })
  }, [data, tab, rating])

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
  const ratingOptions = [
    { value: '', label: t('reviews.filters.allStars') },
    ...[5, 4, 3, 2, 1].map((r) => ({ value: String(r), label: t('reviews.filters.stars', { n: r }) })),
  ]

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <h1 className="text-3xl font-bold text-ink">{t('reviews.title')}</h1>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mint/20 px-3 py-1 text-sm font-bold text-teal-ink">
            <Star className="size-4 fill-current" aria-hidden />
            {t('reviews.avgRating', { rating: n(data.averageRating) })}
          </span>
          <span className="text-sm font-semibold text-ink-muted">{t('reviews.totalReviews', { n: n(data.totalReviews) })}</span>
        </div>
        <SegmentedTabs
          value={tab}
          onChange={(v) => setTab(v as Tab)}
          items={[
            { value: 'all', label: t('reviews.tabs.all') },
            { value: 'awaiting', label: t('reviews.tabs.awaiting') },
            { value: 'flagged', label: t('reviews.tabs.flagged'), badge: data.flaggedCount || undefined },
          ]}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <SearchInput label={t('reviews.filters.search')} placeholder={t('reviews.filters.searchPlaceholder')} className="min-w-[240px] flex-1" />
        <Select label={t('reviews.filters.ratingLabel')} options={ratingOptions} value={rating} onChange={(e) => setRating(e.target.value)} className="w-40" />
      </div>

      {filtered.length === 0 ? (
        <EmptyState title={t('reviews.empty.title')} description={t('reviews.empty.description')} />
      ) : (
        <div className="flex flex-col gap-4">
          {filtered.map((review) => (
            <ReviewCard key={review.id} review={review} onFlag={() => setFlagging(review)} />
          ))}
          <Pagination
            summary={t('reviews.pagination', { from: 1, to: filtered.length, total: n(data.totalCount) })}
            totalPages={Math.max(1, Math.ceil(data.totalCount / 10))}
            current={1}
            prevLabel={t('common.prev')}
            nextLabel={t('common.next')}
          />
        </div>
      )}

      {flagging && <FlagDialog review={flagging} onClose={() => setFlagging(null)} />}
    </div>
  )
}
