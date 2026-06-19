import type { PaymentsData } from '../types'

/**
 * INTEGRATION SEAM — Payments to Verify. Replace with Supabase queries:
 * transfer orders with an uploaded receipt awaiting verification (verify_payment /
 * reject_payment) + COD orders awaiting collection (mark_collected).
 */
const MOCK_PAYMENTS: PaymentsData = {
  pendingCount: 12,
  receipts: [
    { id: 'r1', orderRef: '#HM-8902', buyerName: 'Layla Mansour', amount: 650, submittedAt: '2024-10-24T10:45:00', receiptFilename: 'RECEIPT_8902.PNG' },
    { id: 'r2', orderRef: '#HM-8905', buyerName: 'Ahmed Samir', amount: 1240, submittedAt: '2024-10-24T08:30:00' },
    { id: 'r3', orderRef: '#HM-8899', buyerName: 'Sara Khalil', amount: 320, submittedAt: '2024-10-24T07:15:00' },
    { id: 'r4', orderRef: '#HM-8911', buyerName: 'Karim Fouad', amount: 2100, submittedAt: '2024-10-23T19:00:00' },
  ],
  cod: [
    { id: 'c1', orderRef: '#HM-8888', buyerName: 'Hana Adel', amount: 540, placedAt: '2024-10-23T12:00:00' },
    { id: 'c2', orderRef: '#HM-8884', buyerName: 'Youssef Nabil', amount: 1750, placedAt: '2024-10-22T16:20:00' },
  ],
}

export async function fetchPayments(): Promise<PaymentsData> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return MOCK_PAYMENTS
}
