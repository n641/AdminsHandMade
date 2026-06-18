import type { SuperAdminDashboardData } from '../types'

/**
 * INTEGRATION SEAM — Super Admin dashboard.
 *
 * The UI renders entirely off this function's return value. To go live, replace
 * the mock below with a Supabase call (an aggregate view or an RPC such as
 * `supabase.rpc('super_admin_dashboard')`) that returns `SuperAdminDashboardData`.
 * Nothing in the components or the query hook needs to change.
 */

const MOCK_DASHBOARD: SuperAdminDashboardData = {
  kpis: {
    totalOrders: 1240,
    ordersChangePct: 12,
    totalPayments: 850_000,
    paymentsChangePct: 8.4,
    platformRevenue: 85_000,
    commissionRatePct: 10,
    activeProviders: 156,
    providersAddedThisWeek: 4,
    pendingApplications: 12,
  },
  revenue: [
    { date: '2024-01-01', revenue: 32_000 },
    { date: '2024-02-01', revenue: 41_000 },
    { date: '2024-03-01', revenue: 58_000 },
    { date: '2024-04-01', revenue: 47_000 },
    { date: '2024-05-01', revenue: 72_000 },
    { date: '2024-06-01', revenue: 85_000 },
  ],
  spotlight: [
    { id: 'prov-101', storeName: "Fatma's Textiles", location: 'Aswan, Egypt' },
    { id: 'prov-102', storeName: 'Cairo Clay Co.', location: 'Cairo, Egypt' },
  ],
  recentActivity: [
    {
      id: 'act-1',
      type: 'provider_application',
      reference: 'Handmade Jewelry',
      actorName: 'Amira Khaled',
      actorMeta: 'amira.k@example.com',
      occurredAt: '2024-10-12T14:20:00',
      status: 'pending_review',
    },
    {
      id: 'act-2',
      type: 'payment_verified',
      reference: 'Order #HM-4921',
      actorName: 'Omar Hassan',
      actorMeta: 'Customer',
      occurredAt: '2024-10-12T13:45:00',
      status: 'completed',
    },
    {
      id: 'act-3',
      type: 'refund_requested',
      reference: 'Order #HM-3882',
      actorName: 'Laila Seif',
      actorMeta: 'Customer',
      occurredAt: '2024-10-11T18:10:00',
      status: 'urgent',
    },
  ],
}

export async function fetchSuperAdminDashboard(): Promise<SuperAdminDashboardData> {
  // Simulated latency so loading states are exercised during development.
  await new Promise((resolve) => setTimeout(resolve, 400))
  return MOCK_DASHBOARD
}
