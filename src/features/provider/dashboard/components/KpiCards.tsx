import { ClipboardList, Receipt, CircleDollarSign, Package, TrendingUp } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { KpiCard } from '@/components/ui/KpiCard'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { formatNumber } from '@/lib/format'
import type { ProviderKpis } from '../types'

/** The four store KPI tiles (Figma 3:4197). */
export function KpiCards({ kpis }: { kpis: ProviderKpis }) {
  const { t, i18n } = useTranslation('provider')
  const n = (v: number) => formatNumber(v, i18n.language)

  return (
    <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4" aria-label={t('dashboard.kpiLabel')}>
      <KpiCard
        icon={<ClipboardList className="size-5" aria-hidden />}
        iconClassName="bg-mint/30 text-teal-ink"
        badge={<StatusBadge tone="success">{t('dashboard.kpi.newCount', { n: kpis.pendingOrdersNew })}</StatusBadge>}
        label={t('dashboard.kpi.pendingOrders')}
        value={n(kpis.pendingOrders)}
      />
      <KpiCard
        icon={<Receipt className="size-5" aria-hidden />}
        iconClassName="bg-warning/20 text-warning-ink"
        badge={<StatusBadge tone="warning">{t('dashboard.kpi.priority')}</StatusBadge>}
        label={t('dashboard.kpi.receiptsToVerify')}
        value={n(kpis.receiptsToVerify)}
      />
      <KpiCard
        icon={<CircleDollarSign className="size-5" aria-hidden />}
        iconClassName="bg-primary/20 text-primary"
        badge={
          <span className="inline-flex items-center gap-1 text-xs font-bold text-brand">
            <TrendingUp className="size-3.5" aria-hidden />
            {kpis.totalSalesChangePct}%
          </span>
        }
        label={t('dashboard.kpi.totalSales')}
        value={n(kpis.totalSales)}
        valueClassName="text-brand"
      />
      <KpiCard
        icon={<Package className="size-5" aria-hidden />}
        iconClassName="bg-mint/30 text-teal-ink"
        label={t('dashboard.kpi.activeProducts')}
        value={n(kpis.activeProducts)}
      />
    </section>
  )
}
