import type { ProvidersData } from '../types'

/**
 * INTEGRATION SEAM — Providers Management. Replace with a Supabase query on
 * `providers`. Status changes will call the `set_provider_status` RPC, and the
 * Create Provider form will call `create_provider` (see CreateProviderPage).
 */
const MOCK_PROVIDERS: ProvidersData = {
  stats: { total: 1284, activeNow: 942, pendingReview: 45, newThisMonthPct: 12 },
  totalCount: 1284,
  providers: [
    { id: 'p1', storeName: 'Earth & Fire Pottery', code: 'PRV-0012', ownerName: 'Fatma Ibrahim', category: 'Pottery', productCount: 42, status: 'active' },
    { id: 'p2', storeName: 'The Loom Project', code: 'PRV-0015', ownerName: 'Yasmine Zaki', category: 'Textiles', productCount: 128, status: 'active' },
    { id: 'p3', storeName: 'Oak & Iron Workshops', code: 'PRV-0018', ownerName: 'Omar El-Gohary', category: 'Woodwork', productCount: 15, status: 'inactive' },
    { id: 'p4', storeName: 'Silver Petals Jewelry', code: 'PRV-0022', ownerName: 'Laila Hassan', category: 'Jewelry', productCount: 87, status: 'active' },
  ],
}

export async function fetchProviders(): Promise<ProvidersData> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return MOCK_PROVIDERS
}
