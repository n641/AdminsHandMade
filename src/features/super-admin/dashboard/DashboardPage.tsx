import { AlertTriangle } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { useSuperAdminDashboard } from './hooks/useSuperAdminDashboard'
import { DashboardIntro } from './components/DashboardIntro'
import { KpiCards } from './components/KpiCards'
import { RevenueChart } from './components/RevenueChart'
import { NewSpotlight } from './components/NewSpotlight'
import { RecentActivityTable } from './components/RecentActivityTable'

/** Super Admin landing (SA-1, Figma 3:6591). */
export function DashboardPage() {
  const { data, isPending, isError, refetch } = useSuperAdminDashboard()

  if (isPending) return <DashboardSkeleton />
  if (isError || !data) return <DashboardError onRetry={() => void refetch()} />

  return (
    <div className="flex flex-col gap-8">
      <DashboardIntro />
      <KpiCards kpis={data.kpis} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <RevenueChart data={data.revenue} className="lg:col-span-2" />
        <NewSpotlight providers={data.spotlight} />
      </div>
      <RecentActivityTable rows={data.recentActivity} />
    </div>
  )
}

function DashboardSkeleton() {
  return (
    <div className="flex animate-pulse flex-col gap-8" aria-hidden>
      <div className="h-10 w-64 rounded-lg bg-blush" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-44 rounded-tile bg-blush" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="h-96 rounded-panel bg-blush lg:col-span-2" />
        <div className="h-96 rounded-panel bg-blush" />
      </div>
      <div className="h-64 rounded-panel bg-blush" />
    </div>
  )
}

function DashboardError({ onRetry }: { onRetry: () => void }) {
  const { t } = useTranslation('superAdmin')
  return (
    <Card className="mx-auto mt-10 max-w-md p-10 text-center">
      <AlertTriangle className="mx-auto size-10 text-brand" aria-hidden />
      <h2 className="mt-4 text-xl font-bold text-ink">{t('states.error.title')}</h2>
      <p className="mt-2 text-ink-muted">{t('states.error.message')}</p>
      <Button variant="brand" className="mx-auto mt-6 w-auto px-8" onClick={onRetry}>
        {t('states.error.retry')}
      </Button>
    </Card>
  )
}
