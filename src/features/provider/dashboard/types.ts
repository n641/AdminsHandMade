/**
 * Provider dashboard data contract (P-8).
 *
 * Shaped after the Plan-1 entities (orders, payments, products) scoped to the
 * signed-in provider, so the mock in `api/dashboardApi.ts` can be swapped for a
 * Supabase query/RPC without touching the UI. Money is EGP (whole pounds).
 */

export interface ProviderKpis {
  pendingOrders: number
  /** "12 New" badge — orders awaiting confirmation since last visit. */
  pendingOrdersNew: number
  receiptsToVerify: number
  /** COD orders awaiting collection (plan KPI; reserved for a future card). */
  codToCollect: number
  totalSales: number
  totalSalesChangePct: number
  activeProducts: number
}

/** One bar in the Sales Overview chart. */
export interface SalesPoint {
  /** ISO date — formatted to a localized weekday. */
  date: string
  amount: number
}

export interface TopProduct {
  id: string
  name: string
  salesCount: number
  price: number
  imageUrl?: string | null
}

export type ProviderOrderStatus = 'pending' | 'paid' | 'shipped'

export interface ProviderOrderRow {
  id: string
  ref: string
  customerName: string
  amount: number
  status: ProviderOrderStatus
}

export interface ProviderDashboardData {
  /** Reporting window shown in the welcome header. */
  period: { from: string; to: string }
  kpis: ProviderKpis
  sales: SalesPoint[]
  topProducts: TopProduct[]
  recentOrders: ProviderOrderRow[]
}
