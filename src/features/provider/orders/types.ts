/** Provider Orders (P-4) data contract. Transitions drive the Plan-1 RPCs (confirm_order / reject_order). */

export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'completed' | 'rejected'
export type PaymentMethod = 'transfer' | 'cod'

export interface OrderRow {
  id: string
  ref: string
  placedAt: string
  buyerName: string
  itemCount: number
  total: number
  status: OrderStatus
  paymentMethod: PaymentMethod
}

export interface OrdersData {
  orders: OrderRow[]
  totalCount: number
  /** Count shown in the header subtitle ("…24 active orders…"). */
  activeCount: number
}
