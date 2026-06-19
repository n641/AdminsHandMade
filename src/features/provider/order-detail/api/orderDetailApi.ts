import type { OrderDetailData } from '../types'

/**
 * INTEGRATION SEAM — Order Detail. Replace with a Supabase query for one order
 * (`orders` + items + buyer + receipt) by id. The action buttons drive the RPCs:
 * verify_payment / reject_payment (transfer), mark_out_for_delivery / mark_collected
 * (COD), and complete_order.
 */
const MOCK_ORDER: OrderDetailData = {
  ref: '#HM-8902',
  placedAt: '2023-10-24T14:32:00',
  status: 'verifying',
  paymentMethod: 'transfer',
  items: [
    { id: 'i1', name: 'Speckled Earth Mug', variantLabel: 'Cream / Small', quantity: 2, unitPrice: 250 },
    { id: 'i2', name: 'Hand-woven Linen Coasters', variantLabel: 'Set of 4', quantity: 1, unitPrice: 100 },
  ],
  subtotal: 600,
  shipping: 50,
  total: 650,
  buyer: {
    name: 'Mariam Ahmed',
    location: 'Cairo, Egypt',
    phone: '+20 100 123 4567',
    email: 'mariam.ahmed@example.com',
    totalSpent: 2450,
    loyal: true,
  },
  delivery: {
    type: 'shipping',
    address: '12 Nile St, Zamalek, Cairo, Egypt',
    notes: 'Leave with the doorman if not home.',
    contact: '+20 100 123 4567',
  },
  receiptUrl: null,
  timeline: [
    { key: 'placed', at: '2023-10-24T14:32:00', state: 'done' },
    { key: 'receipt_uploaded', at: '2023-10-24T16:15:00', state: 'done' },
    { key: 'verifying', state: 'current' },
    { key: 'delivered', state: 'upcoming' },
  ],
}

// Integration note: the real query selects the order by id; the mock ignores it.
export async function fetchOrderDetail(): Promise<OrderDetailData> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return MOCK_ORDER
}
