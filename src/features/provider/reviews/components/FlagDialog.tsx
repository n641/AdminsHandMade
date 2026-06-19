import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { TextareaField } from '@/components/ui/TextareaField'
import type { Review } from '../types'

/**
 * Flag-for-removal flow. A `flag_reason` is REQUIRED (Submit stays disabled
 * until non-empty). On submit, call `flag_review(review.id, reason)` — the
 * review stays visible and gains a "pending super-admin review" badge.
 */
export function FlagDialog({ review, onClose }: { review: Review; onClose: () => void }) {
  const { t } = useTranslation('provider')
  const [reason, setReason] = useState('')

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!reason.trim()) return
    // INTEGRATION SEAM: flag_review(review.id, reason)
    onClose()
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={t('reviews.flag.title')}
      closeLabel={t('common.close')}
      footer={
        <>
          <Button type="button" onClick={onClose} className="w-auto bg-blush px-6 text-base text-ink-muted shadow-none hover:bg-line-soft">
            {t('common.cancel')}
          </Button>
          <Button type="submit" form="flag-review-form" disabled={!reason.trim()} className="w-auto bg-brand px-6 text-base text-white hover:bg-brand/90">
            {t('reviews.flag.submit')}
          </Button>
        </>
      }
    >
      <form id="flag-review-form" onSubmit={onSubmit} className="flex flex-col gap-4">
        <p className="text-ink-muted">{t('reviews.flag.body', { product: review.productName })}</p>
        <TextareaField
          label={t('reviews.flag.reasonLabel')}
          placeholder={t('reviews.flag.reasonPlaceholder')}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          required
        />
        <p className="text-xs text-ink-muted">{t('reviews.flag.hint')}</p>
      </form>
    </Modal>
  )
}
