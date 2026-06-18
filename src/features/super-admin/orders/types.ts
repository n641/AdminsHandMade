/** All Orders (SA-5) data contract. Shaped after the Plan-1 `orders` table. */

export type OrderStatus = 'pending' | 'verified' | 'completed' | 'rejected'

export interface OrderRow {
  id: string
  ref: string
  placedAt: string
  buyerName: string
  providerName: string
  total: number
  status: OrderStatus
}

export interface OrdersStats {
  totalOrders: number
  avgOrderValue: number
  avgOrderChangePct: number
  verificationRate: number
  pendingProcessing: number
  pendingActionRequired: number
}

export interface OrdersData {
  stats: OrdersStats
  orders: OrderRow[]
  totalCount: number
}
