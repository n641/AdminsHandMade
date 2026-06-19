import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/cn'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { TextareaField } from '@/components/ui/TextareaField'
import type { OrderRow } from '../types'

export type OrderAction = 'confirm' | 'reject'

/**
 * Confirm/Reject gate for a pending order. On submit, call the matching RPC
 * (`confirm_order` / `reject_order` with the reason) — see the INTEGRATION SEAM.
 */
export function OrderActionDialog({
  action,
  order,
  onClose,
}: {
  action: OrderAction
  order: OrderRow
  onClose: () => void
}) {
  const { t } = useTranslation('provider')
  const [reason, setReason] = useState('')
  const isReject = action === 'reject'

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    // INTEGRATION SEAM: confirm_order(order.id) / reject_order(order.id, reason), then close.
    onClose()
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={t(`orders.dialog.${action}.title`, { ref: order.ref })}
      closeLabel={t('common.close')}
      footer={
        <>
          <Button type="button" onClick={onClose} className="w-auto bg-blush px-6 text-base text-ink-muted shadow-none hover:bg-line-soft">
            {t('common.cancel')}
          </Button>
          <Button
            type="submit"
            form="order-action-form"
            className={cn('w-auto px-6 text-base text-white', isReject ? 'bg-brand hover:bg-brand/90' : 'bg-teal hover:bg-teal/90')}
          >
            {t(`orders.dialog.${action}.confirm`)}
          </Button>
        </>
      }
    >
      <form id="order-action-form" onSubmit={onSubmit} className="flex flex-col gap-4">
        <p className="text-ink-muted">{t(`orders.dialog.${action}.body`, { ref: order.ref, buyer: order.buyerName })}</p>
        {isReject && (
          <TextareaField
            label={t('orders.dialog.reject.reasonLabel')}
            placeholder={t('orders.dialog.reject.reasonPlaceholder')}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        )}
      </form>
    </Modal>
  )
}
