import type { ProviderDashboardData } from '../types'

/**
 * INTEGRATION SEAM — Provider dashboard.
 *
 * Replace the mock with a Supabase call scoped to the signed-in provider (an
 * aggregate view or `rpc('provider_dashboard')`) returning ProviderDashboardData.
 * Nothing in the components or the query hook needs to change.
 */
const MOCK_DASHBOARD: ProviderDashboardData = {
  period: { from: '2023-10-12', to: '2023-10-19' },
  kpis: {
    pendingOrders: 24,
    pendingOrdersNew: 12,
    receiptsToVerify: 8,
    codToCollect: 5,
    totalSales: 15_420,
    totalSalesChangePct: 14,
    activeProducts: 42,
  },
  sales: [
    { date: '2023-10-09', amount: 1200 },
    { date: '2023-10-10', amount: 2400 },
    { date: '2023-10-11', amount: 1800 },
    { date: '2023-10-12', amount: 3100 },
    { date: '2023-10-13', amount: 1500 },
    { date: '2023-10-14', amount: 2800 },
    { date: '2023-10-15', amount: 3600 },
  ],
  topProducts: [
    { id: 'p1', name: 'Terracotta Vase', salesCount: 24, price: 1200 },
    { id: 'p2', name: 'Woven Area Rug', salesCount: 18, price: 3500 },
    { id: 'p3', name: 'Botanical Enamel Pin', salesCount: 56, price: 150 },
  ],
  recentOrders: [
    { id: 'o1', ref: '#HM-9021', customerName: 'Mona Bakir', amount: 850, status: 'pending' },
    { id: 'o2', ref: '#HM-9020', customerName: 'Ahmed Kamel', amount: 1200, status: 'paid' },
    { id: 'o3', ref: '#HM-9019', customerName: 'Soha Dawood', amount: 450, status: 'shipped' },
    { id: 'o4', ref: '#HM-9018', customerName: 'Ziad Yassin', amount: 2100, status: 'paid' },
  ],
}

export async function fetchProviderDashboard(): Promise<ProviderDashboardData> {
  await new Promise((resolve) => setTimeout(resolve, 400))
  return MOCK_DASHBOARD
}
