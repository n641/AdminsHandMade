import { useState } from 'react'
import { Eye, Receipt } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { TextareaField } from '@/components/ui/TextareaField'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { formatMoney } from '@/lib/format'
import type { OrderDetailData } from '../types'

/**
 * Right-column action panel. Transfer orders verify a receipt (verify_payment /
 * reject_payment); COD orders advance fulfilment (mark_out_for_delivery /
 * mark_collected). All handlers are INTEGRATION SEAMS.
 */
export function PaymentPanel({ order }: { order: OrderDetailData }) {
  const { t, i18n } = useTranslation('provider')
  const [modal, setModal] = useState<'receipt' | 'reject' | null>(null)
  const [reason, setReason] = useState('')
  const isTransfer = order.paymentMethod === 'transfer'

  return (
    <Card className="flex flex-col gap-4 border-teal/20 p-6">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-lg font-bold text-ink">
          {isTransfer ? t('orderDetail.verifyPayment') : t('orderDetail.fulfilment')}
        </h3>
        <StatusBadge tone={isTransfer ? 'success' : 'info'}>{t(`orderDetail.payment.${order.paymentMethod}`)}</StatusBadge>
      </div>

      {isTransfer ? (
        <>
          <button
            type="button"
            onClick={() => setModal('receipt')}
            className="group relative h-56 w-full overflow-hidden rounded-2xl border border-line-soft bg-blush"
          >
            {order.receiptUrl ? (
              <img src={order.receiptUrl} alt="" className="size-full object-cover" />
            ) : (
              <span className="flex size-full flex-col items-center justify-center gap-2 text-ink-muted/60">
                <Receipt className="size-10" aria-hidden />
                <span className="text-sm">{t('orderDetail.receipt')}</span>
              </span>
            )}
            <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 bg-ink/60 py-2 text-sm font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
              <Eye className="size-4" aria-hidden />
              {t('orderDetail.viewFullImage')}
            </span>
          </button>
          <p className="text-sm text-ink-muted">{t('orderDetail.verifyHint', { amount: formatMoney(order.total, i18n.language) })}</p>
          <div className="grid grid-cols-2 gap-3">
            <Button className="bg-teal text-base text-white hover:bg-teal/90">{t('orderDetail.verify')}</Button>
            <Button onClick={() => setModal('reject')} className="bg-primary text-base text-white hover:bg-primary/90">
              {t('orderDetail.reject')}
            </Button>
          </div>
        </>
      ) : (
        <div className="flex flex-col gap-3">
          <p className="text-sm text-ink-muted">{t('orderDetail.codHint')}</p>
          <Button variant="brand" className="text-base">{t('orderDetail.markOutForDelivery')}</Button>
          <Button className="bg-teal text-base text-white hover:bg-teal/90">{t('orderDetail.markCollected')}</Button>
        </div>
      )}

      <Modal open={modal === 'receipt'} onClose={() => setModal(null)} title={t('orderDetail.receipt')} closeLabel={t('common.close')} className="max-w-xl">
        <div className="flex h-[60vh] items-center justify-center rounded-2xl bg-blush text-ink-muted/50">
          {order.receiptUrl ? (
            <img src={order.receiptUrl} alt="" className="max-h-full rounded-2xl object-contain" />
          ) : (
            <Receipt className="size-16" aria-hidden />
          )}
        </div>
      </Modal>

      <Modal
        open={modal === 'reject'}
        onClose={() => setModal(null)}
        title={t('orderDetail.rejectTitle')}
        closeLabel={t('common.close')}
        footer={
          <>
            <Button type="button" onClick={() => setModal(null)} className="w-auto bg-blush px-6 text-base text-ink-muted shadow-none hover:bg-line-soft">
              {t('common.cancel')}
            </Button>
            <Button type="submit" form="reject-payment-form" className="w-auto bg-primary px-6 text-base text-white hover:bg-primary/90">
              {t('orderDetail.reject')}
            </Button>
          </>
        }
      >
        <form
          id="reject-payment-form"
          onSubmit={(e) => {
            e.preventDefault()
            // INTEGRATION SEAM: reject_payment(order, reason)
            setModal(null)
          }}
          className="flex flex-col gap-4"
        >
          <p className="text-ink-muted">{t('orderDetail.rejectBody')}</p>
          <TextareaField
            label={t('orderDetail.rejectReasonLabel')}
            placeholder={t('orderDetail.rejectReasonPlaceholder')}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        </form>
      </Modal>
    </Card>
  )
}
