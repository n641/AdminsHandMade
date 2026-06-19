import type { StoreSettings } from '../types'

/** INTEGRATION SEAM — Store Settings. Replace with a Supabase read/update on the provider's store row. */
const MOCK_SETTINGS: StoreSettings = {
  storeName: 'The Artisanal Haven',
  tagline: 'Handcrafted with love in Cairo',
  bio: "We specialize in hand-poured soy candles and artisanal pottery inspired by Egypt's rich cultural heritage. Every piece is crafted in small batches to ensure quality and authenticity.",
  logoUrl: null,
  whatsapp: '1234567890',
  currency: 'EGP',
  bankDetails: 'Bank: CIB Egypt\nAccount Name: Laila Ahmed Fine Crafts\nAccount Number: 100045678912\nInstapay Handle: laila@instapay',
  updatedAt: '2023-10-24',
}

export async function fetchStoreSettings(): Promise<StoreSettings> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return MOCK_SETTINGS
}
