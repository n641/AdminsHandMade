import { ShoppingBag, Wallet, CircleDollarSign, Users, AlertTriangle, TrendingUp } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { KpiCard, type KpiCardProps } from '@/components/ui/KpiCard'
import { formatNumber } from '@/lib/format'
import type { DashboardKpis } from '../types'

/** The five platform KPI tiles (Figma 3:6605). */
export function KpiCards({ kpis }: { kpis: DashboardKpis }) {
  const { t, i18n } = useTranslation('superAdmin')
  const n = (value: number) => formatNumber(value, i18n.language)
  const trendUp = <TrendingUp className="size-3.5" aria-hidden />
  const egp = t('units.egp')

  const cards: KpiCardProps[] = [
    {
      icon: <ShoppingBag className="size-5" aria-hidden />,
      iconClassName: 'bg-mint/30 text-teal-ink',
      label: t('kpi.totalOrders'),
      value: n(kpis.totalOrders),
      hint: { icon: trendUp, text: t('kpi.ordersTrend', { pct: kpis.ordersChangePct }), tone: 'positive' },
    },
    {
      icon: <Wallet className="size-5" aria-hidden />,
      iconClassName: 'bg-primary/20 text-primary',
      label: t('kpi.totalPayments'),
      value: n(kpis.totalPayments),
      unit: egp,
      hint: { icon: trendUp, text: t('kpi.paymentsTrend', { pct: kpis.paymentsChangePct }), tone: 'positive' },
    },
    {
      icon: <CircleDollarSign className="size-5" aria-hidden />,
      iconClassName: 'bg-warning/20 text-warning-ink',
      label: t('kpi.platformRevenue'),
      value: n(kpis.platformRevenue),
      unit: egp,
      hint: { text: t('kpi.commissionFee', { pct: kpis.commissionRatePct }), tone: 'muted' },
    },
    {
      icon: <Users className="size-5" aria-hidden />,
      iconClassName: 'bg-mint/30 text-teal-ink',
      label: t('kpi.activeProviders'),
      value: n(kpis.activeProviders),
      hint: { icon: trendUp, text: t('kpi.providersNew', { n: kpis.providersAddedThisWeek }), tone: 'muted' },
    },
    {
      icon: <AlertTriangle className="size-5" aria-hidden />,
      iconClassName: 'bg-primary text-white',
      label: t('kpi.pendingApps'),
      value: n(kpis.pendingApplications),
      hint: { icon: <AlertTriangle className="size-3.5" aria-hidden />, text: t('kpi.requiresAttention') },
      highlighted: true,
    },
  ]

  return (
    <section
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-5"
      aria-label={t('kpi.sectionLabel')}
    >
      {cards.map((card) => (
        <KpiCard key={card.label} {...card} />
      ))}
    </section>
  )
}
