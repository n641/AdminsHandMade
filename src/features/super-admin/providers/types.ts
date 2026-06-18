/** Providers Management (SA-2) data contract. Shaped after the `providers` table. */

export type ProviderStatus = 'active' | 'inactive' | 'pending'

export interface ProviderRow {
  id: string
  storeName: string
  code: string
  ownerName: string
  category: string
  productCount: number
  status: ProviderStatus
  logoUrl?: string | null
}

export interface ProvidersStats {
  total: number
  activeNow: number
  pendingReview: number
  newThisMonthPct: number
}

export interface ProvidersData {
  stats: ProvidersStats
  providers: ProviderRow[]
  totalCount: number
}
