/** Order Detail (P-5) data contract. Transitions drive the Plan-1 payment/fulfilment RPCs. */

export type PaymentMethod = 'transfer' | 'cod'
export type OrderDetailStatus =
  | 'awaiting_payment'
  | 'verifying'
  | 'confirmed'
  | 'out_for_delivery'
  | 'completed'
  | 'rejected'

export interface OrderItem {
  id: string
  name: string
  variantLabel?: string
  quantity: number
  unitPrice: number
  imageUrl?: string | null
}

/** A step in the fulfilment timeline; `key` resolves to a localized label. */
export interface TimelineStep {
  key: string
  at?: string
  state: 'done' | 'current' | 'upcoming'
}

export interface OrderBuyer {
  name: string
  location: string
  phone: string
  email: string
  totalSpent: number
  loyal: boolean
  avatarUrl?: string | null
}

export interface OrderDelivery {
  type: 'shipping' | 'pickup'
  address?: string
  notes?: string
  contact?: string
}

export interface OrderDetailData {
  ref: string
  placedAt: string
  status: OrderDetailStatus
  paymentMethod: PaymentMethod
  items: OrderItem[]
  subtotal: number
  shipping: number
  total: number
  buyer: OrderBuyer
  delivery: OrderDelivery
  /** Transfer orders: the uploaded receipt to verify. */
  receiptUrl?: string | null
  timeline: TimelineStep[]
}
