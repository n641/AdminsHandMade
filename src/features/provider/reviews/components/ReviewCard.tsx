import { Reply, Flag, Clock, Image as ImageIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/Card'
import { Avatar } from '@/components/ui/Avatar'
import { StarRating } from '@/components/ui/StarRating'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { formatDate } from '@/lib/format'
import type { Review } from '../types'

/** One review row: product · reviewer + stars + body · actions (Reply / Flag). */
export function ReviewCard({ review, onFlag }: { review: Review; onFlag: () => void }) {
  const { t, i18n } = useTranslation('provider')
  const isFlagged = review.status === 'flagged'

  return (
    <Card className="flex flex-col gap-4 p-6 lg:flex-row lg:gap-6">
      {/* Product */}
      <div className="flex items-center gap-3 lg:w-48 lg:shrink-0 lg:flex-col lg:items-start">
        <span className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-blush text-ink-muted/50">
          {review.productImageUrl ? <img src={review.productImageUrl} alt="" className="size-full object-cover" /> : <ImageIcon className="size-5" aria-hidden />}
        </span>
        <div className="min-w-0">
          <p className="font-semibold text-ink">{review.productName}</p>
          <p className="text-xs text-ink-muted">{t('reviews.productId', { code: review.productCode })}</p>
        </div>
      </div>

      {/* Review body */}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <Avatar name={review.reviewerName} src={review.avatarUrl} className="bg-mint/30 text-teal-ink" />
            <div>
              <p className="font-semibold text-ink">{review.reviewerName}</p>
              <p className="text-xs text-ink-muted">{formatDate(review.createdAt, i18n.language)}</p>
            </div>
          </div>
          <StarRating value={review.rating} />
        </div>
        <p className="mt-3 text-ink-muted">{review.body}</p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          {isFlagged && (
            <StatusBadge tone="warning">
              <Clock className="me-1 size-3.5" aria-hidden />
              {t('reviews.pendingBadge')}
            </StatusBadge>
          )}
          <div className="ms-auto flex items-center gap-2">
            <button type="button" className="inline-flex items-center gap-1.5 rounded-full border border-teal px-4 py-1.5 text-sm font-semibold text-teal transition-colors hover:bg-teal/5">
              <Reply className="size-4 rtl:-scale-x-100" aria-hidden />
              {review.replied ? t('reviews.replied') : t('reviews.reply')}
            </button>
            {/* No direct delete (plan P-7): flag-for-removal only, and not on already-flagged reviews. */}
            {!isFlagged && (
              <button type="button" onClick={onFlag} className="inline-flex items-center gap-1.5 rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand transition-colors hover:bg-brand/5">
                <Flag className="size-4" aria-hidden />
                {t('reviews.flagAction')}
              </button>
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}
