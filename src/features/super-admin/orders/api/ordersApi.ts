import type { OrdersData } from '../types'

/**
 * INTEGRATION SEAM — All Orders. Replace the mock with a Supabase query
 * (platform-wide `orders` joined to providers/buyers, filtered by status/provider).
 */
const MOCK_ORDERS: OrdersData = {
  stats: {
    totalOrders: 1240,
    avgOrderValue: 845,
    avgOrderChangePct: 12,
    verificationRate: 94.2,
    pendingProcessing: 24,
    pendingActionRequired: 1,
  },
  totalCount: 1240,
  orders: [
    { id: 'o1', ref: '#HM-8902', placedAt: '2023-10-24', buyerName: 'Layla Mansour', providerName: 'Artisan Haven', total: 650, status: 'pending' },
    { id: 'o2', ref: '#HM-8898', placedAt: '2023-10-23', buyerName: 'Omar Khalil', providerName: 'Pure Textiles', total: 1240, status: 'verified' },
    { id: 'o3', ref: '#HM-8891', placedAt: '2023-10-23', buyerName: 'Zainab Al-Fayed', providerName: 'Clay & Petal', total: 420, status: 'completed' },
    { id: 'o4', ref: '#HM-8885', placedAt: '2023-10-22', buyerName: 'Karim Hassan', providerName: 'Wood Wonders', total: 3100, status: 'rejected' },
    { id: 'o5', ref: '#HM-8882', placedAt: '2023-10-22', buyerName: 'Nour El-Sayed', providerName: 'Artisan Haven', total: 950, status: 'completed' },
  ],
}

export async function fetchOrders(): Promise<OrdersData> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return MOCK_ORDERS
}
