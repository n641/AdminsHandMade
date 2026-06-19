/** Store Settings (P-1) data contract. Bank/transfer details + WhatsApp are buyer-visible. */

export interface StoreSettings {
  storeName: string
  tagline: string
  bio: string
  logoUrl?: string | null
  whatsapp: string
  currency: string
  /** Free-text block (bank, account name, IBAN, Instapay handle…) shown to buyers. */
  bankDetails: string
  updatedAt: string
}
