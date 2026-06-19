import { useState } from 'react'
import { Filter, ArrowDownNarrowWide, Receipt, FileText, ExternalLink } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { TextareaField } from '@/components/ui/TextareaField'
import { Avatar } from '@/components/ui/Avatar'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageSkeleton } from '@/components/ui/PageSkeleton'
import { ErrorState } from '@/components/ui/ErrorState'
import { formatActivityDate, formatNumber } from '@/lib/format'
import { usePayments } from './hooks/usePayments'
import type { CodPayment, ReceiptPayment } from './types'

export function PaymentsPage() {
  const { t, i18n } = useTranslation('provider')
  const { data, isPending, isError, refetch } = usePayments()
  const [modal, setModal] = useState<{ type: 'receipt' | 'reject'; payment: ReceiptPayment } | null>(null)
  const [reason, setReason] = useState('')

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

  const money = (v: number) => `${formatNumber(v, i18n.language)} ${t('payments.egp')}`

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold text-ink">{t('payments.title')}</h1>
            <StatusBadge tone="danger">{t('payments.pending', { n: data.pendingCount })}</StatusBadge>
          </div>
          <p className="text-ink-muted">{t('payments.subtitle')}</p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink-muted transition-colors hover:bg-blush">
            <Filter className="size-4" aria-hidden />
            {t('common.filters')}
          </button>
          <button type="button" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink-muted transition-colors hover:bg-blush">
            <ArrowDownNarrowWide className="size-4" aria-hidden />
            {t('payments.sortNewest')}
          </button>
        </div>
      </div>

      {/* Transfer receipts */}
      <section className="flex flex-col gap-4" aria-label={t('payments.transferTitle')}>
        <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
          <Receipt className="size-5 text-brand" aria-hidden />
          {t('payments.transferTitle')}
          <span className="text-sm font-semibold text-ink-muted">({data.receipts.length})</span>
        </h2>
        {data.receipts.length === 0 ? (
          <Card><EmptyState title={t('payments.emptyReceipts')} /></Card>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {data.receipts.map((r) => (
              <ReceiptCard key={r.id} payment={r} money={money} onView={() => setModal({ type: 'receipt', payment: r })} onReject={() => { setReason(''); setModal({ type: 'reject', payment: r }) }} />
            ))}
          </div>
        )}
      </section>

      {/* COD awaiting collection */}
      <section className="flex flex-col gap-4" aria-label={t('payments.codTitle')}>
        <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
          <FileText className="size-5 text-teal" aria-hidden />
          {t('payments.codTitle')}
          <span className="text-sm font-semibold text-ink-muted">({data.cod.length})</span>
        </h2>
        {data.cod.length === 0 ? (
          <Card><EmptyState title={t('payments.emptyCod')} /></Card>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {data.cod.map((c) => (
              <CodCard key={c.id} payment={c} money={money} />
            ))}
          </div>
        )}
      </section>

      {/* Receipt viewer */}
      <Modal open={modal?.type === 'receipt'} onClose={() => setModal(null)} title={t('payments.receiptTitle', { ref: modal?.payment.orderRef ?? '' })} closeLabel={t('common.close')} className="max-w-xl">
        <div className="flex h-[60vh] items-center justify-center rounded-2xl bg-blush text-ink-muted/50">
          {modal?.payment.receiptUrl ? (
            <img src={modal.payment.receiptUrl} alt="" className="max-h-full rounded-2xl object-contain" />
          ) : (
            <Receipt className="size-16" aria-hidden />
          )}
        </div>
      </Modal>

      {/* Reject reason */}
      <Modal
        open={modal?.type === 'reject'}
        onClose={() => setModal(null)}
        title={t('payments.rejectTitle')}
        closeLabel={t('common.close')}
        footer={
          <>
            <Button type="button" onClick={() => setModal(null)} className="w-auto bg-blush px-6 text-base text-ink-muted shadow-none hover:bg-line-soft">
              {t('common.cancel')}
            </Button>
            <Button type="submit" form="reject-receipt-form" className="w-auto bg-primary px-6 text-base text-white hover:bg-primary/90">
              {t('payments.reject')}
            </Button>
          </>
        }
      >
        <form
          id="reject-receipt-form"
          onSubmit={(e) => {
            e.preventDefault()
            // INTEGRATION SEAM: reject_payment(modal.payment, reason)
            setModal(null)
          }}
          className="flex flex-col gap-4"
        >
          <p className="text-ink-muted">{t('payments.rejectBody')}</p>
          <TextareaField label={t('payments.rejectReasonLabel')} placeholder={t('payments.rejectReasonPlaceholder')} value={reason} onChange={(e) => setReason(e.target.value)} />
        </form>
      </Modal>
    </div>
  )
}

function InfoBar({ orderRef, amount, money }: { orderRef: string; amount: number; money: (v: number) => string }) {
  const { t } = useTranslation('provider')
  return (
    <div className="flex items-center justify-between rounded-2xl bg-blush px-4 py-3">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">{t('payments.orderRef')}</p>
        <p className="font-bold text-ink">{orderRef}</p>
      </div>
      <div className="text-end">
        <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">{t('payments.amount')}</p>
        <p className="font-bold text-brand">{money(amount)}</p>
      </div>
    </div>
  )
}

function ReceiptCard({
  payment,
  money,
  onView,
  onReject,
}: {
  payment: ReceiptPayment
  money: (v: number) => string
  onView: () => void
  onReject: () => void
}) {
  const { t, i18n } = useTranslation('provider')
  return (
    <Card className="flex flex-col gap-4 p-5">
      <div className="flex items-center gap-3">
        <Avatar name={payment.buyerName} className="bg-mint/30 text-teal-ink" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-ink">{payment.buyerName}</p>
          <p className="text-xs text-ink-muted">{formatActivityDate(payment.submittedAt, i18n.language)}</p>
        </div>
        <button type="button" onClick={onView} aria-label={t('payments.viewReceipt')} className="flex size-8 items-center justify-center rounded-full text-ink-muted hover:bg-blush">
          <ExternalLink className="size-4" aria-hidden />
        </button>
      </div>
      <InfoBar orderRef={payment.orderRef} amount={payment.amount} money={money} />
      <button type="button" onClick={onView} className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl border border-line-soft bg-blush text-ink-muted/50">
        {payment.receiptUrl ? (
          <img src={payment.receiptUrl} alt="" className="size-full object-cover" />
        ) : (
          <Receipt className="size-8" aria-hidden />
        )}
        {payment.receiptFilename && (
          <span className="absolute start-2 top-2 rounded-md bg-ink/60 px-2 py-0.5 text-xs font-semibold text-white">
            {payment.receiptFilename}
          </span>
        )}
      </button>
      <div className="grid grid-cols-2 gap-3">
        <Button variant="brand" className="text-base">{t('payments.verify')}</Button>
        <Button onClick={onReject} className="border border-brand bg-transparent text-base text-brand shadow-none hover:bg-brand/5">
          {t('payments.reject')}
        </Button>
      </div>
    </Card>
  )
}

function CodCard({ payment, money }: { payment: CodPayment; money: (v: number) => string }) {
  const { t, i18n } = useTranslation('provider')
  return (
    <Card className="flex flex-col gap-4 p-5">
      <div className="flex items-center gap-3">
        <Avatar name={payment.buyerName} className="bg-primary/15 text-primary" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-ink">{payment.buyerName}</p>
          <p className="text-xs text-ink-muted">{formatActivityDate(payment.placedAt, i18n.language)}</p>
        </div>
        <StatusBadge tone="info">{t('payments.cod')}</StatusBadge>
      </div>
      <InfoBar orderRef={payment.orderRef} amount={payment.amount} money={money} />
      <Button className="bg-teal text-base text-white hover:bg-teal/90">{t('payments.markCollected')}</Button>
    </Card>
  )
}
