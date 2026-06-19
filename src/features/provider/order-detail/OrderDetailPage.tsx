import { Link, useParams } from 'react-router-dom'
import { ChevronRight, Printer, MessageCircle, Mail, Image as ImageIcon, MapPin } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import { StatusBadge, type BadgeTone } from '@/components/ui/StatusBadge'
import { PageSkeleton } from '@/components/ui/PageSkeleton'
import { ErrorState } from '@/components/ui/ErrorState'
import { formatActivityDate, formatMoney } from '@/lib/format'
import { useOrderDetail } from './hooks/useOrderDetail'
import { OrderTimeline } from './components/OrderTimeline'
import { PaymentPanel } from './components/PaymentPanel'
import type { OrderDetailStatus, OrderItem } from './types'

const STATUS_TONE: Record<OrderDetailStatus, BadgeTone> = {
  awaiting_payment: 'warning',
  verifying: 'warning',
  confirmed: 'info',
  out_for_delivery: 'info',
  completed: 'success',
  rejected: 'danger',
}

export function OrderDetailPage() {
  const { orderId = '' } = useParams()
  const { t, i18n } = useTranslation('provider')
  const { data, isPending, isError, refetch } = useOrderDetail(orderId)

  if (isPending) return <PageSkeleton stats={2} />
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

  const money = (v: number) => `${formatMoney(v, i18n.language)} ${t('orderDetail.egp')}`

  return (
    <div className="flex flex-col gap-6">
      {/* Breadcrumb + header */}
      <div className="flex flex-col gap-4">
        <nav className="flex items-center gap-1 text-sm text-ink-muted" aria-label="Breadcrumb">
          <Link to="/provider/orders" className="hover:text-brand">{t('nav.orders')}</Link>
          <ChevronRight className="size-4 rtl:rotate-180" aria-hidden />
          <span className="text-ink">{t('orderDetail.details')}</span>
        </nav>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-bold text-brand">{t('orderDetail.orderRef', { ref: data.ref })}</h1>
              <StatusBadge tone={STATUS_TONE[data.status]}>{t(`orderDetail.status.${data.status}`)}</StatusBadge>
            </div>
            <p className="text-ink-muted">{t('orderDetail.placedOn', { date: formatActivityDate(data.placedAt, i18n.language) })}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button className="w-auto gap-2 bg-surface px-5 text-base text-ink-muted shadow-none ring-1 ring-line hover:bg-blush">
              <Printer className="size-4" aria-hidden />
              {t('orderDetail.printInvoice')}
            </Button>
            <Button variant="brand" className="w-auto px-5 text-base">{t('orderDetail.completeOrder')}</Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main column */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          {/* Items */}
          <Card className="p-6">
            <h3 className="text-lg font-bold text-ink">{t('orderDetail.itemsSummary')}</h3>
            <ul className="mt-4 flex flex-col divide-y divide-line-soft/60">
              {data.items.map((item) => (
                <ItemRow key={item.id} item={item} money={money} />
              ))}
            </ul>
            <dl className="mt-4 space-y-2 border-t border-line-soft pt-4 text-sm">
              <SummaryRow label={t('orderDetail.subtotal')} value={money(data.subtotal)} />
              <SummaryRow label={t('orderDetail.shipping')} value={money(data.shipping)} />
              <div className="flex items-center justify-between pt-2 text-base">
                <dt className="font-bold text-ink">{t('orderDetail.total')}</dt>
                <dd className="text-lg font-bold text-brand">{money(data.total)}</dd>
              </div>
            </dl>
          </Card>

          {/* Buyer */}
          <Card className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <Avatar name={data.buyer.name} src={data.buyer.avatarUrl} className="size-16 bg-mint/30 text-base text-teal-ink" />
              <div>
                <p className="text-lg font-bold text-ink">{data.buyer.name}</p>
                <p className="text-sm text-ink-muted">{data.buyer.location}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <a
                    href={`https://wa.me/${data.buyer.phone.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-success-surface px-3 py-1.5 text-xs font-bold text-success"
                  >
                    <MessageCircle className="size-3.5" aria-hidden />
                    {t('orderDetail.whatsapp')}
                  </a>
                  <a href={`mailto:${data.buyer.email}`} className="inline-flex items-center gap-1.5 px-2 py-1.5 text-xs font-bold text-ink-muted hover:text-brand">
                    <Mail className="size-3.5" aria-hidden />
                    {t('orderDetail.sendEmail')}
                  </a>
                </div>
              </div>
            </div>
            <div className="rounded-2xl bg-blush p-4 text-center">
              <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">{t('orderDetail.totalSpent')}</p>
              <p className="text-lg font-bold text-ink">{money(data.buyer.totalSpent)}</p>
              {data.buyer.loyal && <StatusBadge tone="success" className="mt-1">{t('orderDetail.loyalCustomer')}</StatusBadge>}
            </div>
          </Card>

          {/* Delivery */}
          <Card className="p-6">
            <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
              <MapPin className="size-5 text-brand" aria-hidden />
              {t('orderDetail.deliveryInfo')}
            </h3>
            <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <Field label={t('orderDetail.deliveryType')} value={t(`orderDetail.delivery.${data.delivery.type}`)} />
              <Field label={t('orderDetail.contact')} value={data.delivery.contact ?? '—'} />
              <Field label={t('orderDetail.address')} value={data.delivery.address ?? '—'} className="sm:col-span-2" />
              {data.delivery.notes && <Field label={t('orderDetail.notes')} value={data.delivery.notes} className="sm:col-span-2" />}
            </dl>
          </Card>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-6">
          <OrderTimeline steps={data.timeline} />
          <PaymentPanel order={data} />
        </div>
      </div>
    </div>
  )
}

function ItemRow({ item, money }: { item: OrderItem; money: (v: number) => string }) {
  return (
    <li className="flex items-center gap-4 py-3 first:pt-0">
      <span className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-blush text-ink-muted/50">
        {item.imageUrl ? <img src={item.imageUrl} alt="" className="size-full object-cover" /> : <ImageIcon className="size-5" aria-hidden />}
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-ink">{item.name}</p>
        {item.variantLabel && <p className="text-xs text-ink-muted">{item.variantLabel}</p>}
      </div>
      <p className="shrink-0 text-sm text-ink-muted">×{item.quantity}</p>
      <p className="shrink-0 font-bold text-brand">{money(item.unitPrice * item.quantity)}</p>
    </li>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-ink-muted">
      <dt>{label}</dt>
      <dd className="font-semibold text-ink">{value}</dd>
    </div>
  )
}

function Field({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div className={className}>
      <dt className="text-xs font-bold uppercase tracking-wider text-ink-muted">{label}</dt>
      <dd className="mt-1 text-ink">{value}</dd>
    </div>
  )
}
