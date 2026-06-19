import type { OrdersData } from '../types'

/**
 * INTEGRATION SEAM — Provider Orders. Replace with a Supabase query on `orders`
 * for the signed-in provider. Confirm/Reject call the `confirm_order` /
 * `reject_order` RPCs (see OrderActionDialog).
 */
const MOCK_ORDERS: OrdersData = {
  totalCount: 24,
  activeCount: 24,
  orders: [
    { id: 'o1', ref: '#HM-8902', placedAt: '2024-10-24', buyerName: 'Mariam Ahmed', itemCount: 2, total: 650, status: 'pending', paymentMethod: 'transfer' },
    { id: 'o2', ref: '#HM-8895', placedAt: '2024-10-23', buyerName: 'Omar Aly', itemCount: 1, total: 1200, status: 'confirmed', paymentMethod: 'cod' },
    { id: 'o3', ref: '#HM-8890', placedAt: '2024-10-22', buyerName: 'Khaled Saad', itemCount: 3, total: 450, status: 'rejected', paymentMethod: 'transfer' },
    { id: 'o4', ref: '#HM-8885', placedAt: '2024-10-21', buyerName: 'Nour Hany', itemCount: 2, total: 980, status: 'shipped', paymentMethod: 'cod' },
    { id: 'o5', ref: '#HM-8880', placedAt: '2024-10-20', buyerName: 'Salma Fathi', itemCount: 1, total: 2100, status: 'completed', paymentMethod: 'transfer' },
  ],
}

export async function fetchProviderOrders(): Promise<OrdersData> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return MOCK_ORDERS
}
