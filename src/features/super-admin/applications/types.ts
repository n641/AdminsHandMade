/** Partner Applications (SA-3) data contract. Approve → `approve_application`, Reject → `reject_application`. */

export interface ApplicationItem {
  id: string
  applicantName: string
  email: string
  storeName: string
  category: string
  about: string
  portfolioCount: number
}

export interface ApplicationsStats {
  awaitingReview: number
  activePartners: number
  growthMoMPct: number
  avgResponseDays: number
}

export interface ApplicationsData {
  stats: ApplicationsStats
  counts: { pending: number; approved: number; rejected: number }
  pending: ApplicationItem[]
}
