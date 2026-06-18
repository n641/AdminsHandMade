/**
 * Super Admin dashboard data contract (SA-1).
 *
 * These types describe what the backend will eventually return — shaped after
 * the Plan-1 entities (orders, payments, providers, applications) so the
 * `api/dashboardApi.ts` mock can be swapped for a Supabase query/RPC without
 * touching the UI. All money values are in EGP (whole pounds).
 */

export interface DashboardKpis {
  totalOrders: number
  ordersChangePct: number
  totalPayments: number
  paymentsChangePct: number
  platformRevenue: number
  commissionRatePct: number
  activeProviders: number
  providersAddedThisWeek: number
  pendingApplications: number
}

export interface RevenuePoint {
  /** First day of the month, ISO date — formatted to a localized short month. */
  date: string
  revenue: number
}

export interface SpotlightProvider {
  id: string
  storeName: string
  location: string
}

/** Drives the row's icon, title and primary action in the activity table. */
export type ActivityType = 'provider_application' | 'payment_verified' | 'refund_requested'

/** Maps to a `StatusBadge` tone in the UI. */
export type ActivityStatus = 'pending_review' | 'completed' | 'urgent'

export interface ActivityRow {
  id: string
  type: ActivityType
  /** Contextual subtitle under the title (shop name, order reference, …). */
  reference: string
  actorName: string
  /** Email or role descriptor shown beneath the actor name. */
  actorMeta: string
  /** ISO timestamp — formatted to the active locale at render time. */
  occurredAt: string
  status: ActivityStatus
}

export interface SuperAdminDashboardData {
  kpis: DashboardKpis
  revenue: RevenuePoint[]
  spotlight: SpotlightProvider[]
  recentActivity: ActivityRow[]
}
