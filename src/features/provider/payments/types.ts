/** Payments to Verify (P-6) data contract. Split into transfer receipts + COD awaiting collection. */

export interface ReceiptPayment {
  id: string
  orderRef: string
  buyerName: string
  amount: number
  submittedAt: string
  receiptUrl?: string | null
  receiptFilename?: string
}

export interface CodPayment {
  id: string
  orderRef: string
  buyerName: string
  amount: number
  placedAt: string
}

export interface PaymentsData {
  pendingCount: number
  receipts: ReceiptPayment[]
  cod: CodPayment[]
}
