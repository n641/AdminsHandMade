/**
 * Reviews (P-7) data contract.
 *
 * Provider can Reply and **Flag for removal** (requires a `flag_reason` →
 * `flag_review` RPC). Flagged reviews STAY visible with a "pending super-admin
 * review" badge; there is NO direct delete (the design's Delete is intentionally
 * replaced by Flag per the plan).
 */

export type ReviewStatus = 'published' | 'flagged'

export interface Review {
  id: string
  reviewerName: string
  rating: number
  createdAt: string
  productName: string
  productCode: string
  body: string
  status: ReviewStatus
  /** True once the provider has replied. */
  replied: boolean
  avatarUrl?: string | null
  productImageUrl?: string | null
}

export interface ReviewsData {
  averageRating: number
  totalReviews: number
  flaggedCount: number
  reviews: Review[]
  totalCount: number
}
