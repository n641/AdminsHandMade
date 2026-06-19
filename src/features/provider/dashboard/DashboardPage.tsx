import { useTranslation } from "react-i18next";
import { PageSkeleton } from "@/components/ui/PageSkeleton";
import { ErrorState } from "@/components/ui/ErrorState";
import { useProviderDashboard } from "./hooks/useProviderDashboard";
import { WelcomeSection } from "./components/WelcomeSection";
import { KpiCards } from "./components/KpiCards";
import { SalesOverviewChart } from "./components/SalesOverviewChart";
import { TopProducts } from "./components/TopProducts";
import { RecentOrdersTable } from "./components/RecentOrdersTable";

/** Provider landing (P-8, Figma 3:4153). */
export function DashboardPage() {
  const { t } = useTranslation("provider");
  const { data, isPending, isError, refetch } = useProviderDashboard();

  if (isPending) return <PageSkeleton stats={4} />;
  if (isError || !data) {
    return (
      <ErrorState
        title={t("states.error.title")}
        message={t("states.error.message")}
        retryLabel={t("states.error.retry")}
        onRetry={() => void refetch()}
      />
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <WelcomeSection period={data.period} />
      <KpiCards kpis={data.kpis} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <SalesOverviewChart data={data.sales} className="lg:col-span-2" />
        <TopProducts products={data.topProducts} />
      </div>
      <RecentOrdersTable orders={data.recentOrders} />
    </div>
  );
}
