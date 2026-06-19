import type { ReviewsData } from '../types'

/**
 * INTEGRATION SEAM — Reviews. Replace with a Supabase query on `reviews` for the
 * provider's products. The Flag action calls `flag_review(review_id, flag_reason)`;
 * the review stays visible and gains a "pending super-admin review" badge.
 */
const MOCK_REVIEWS: ReviewsData = {
  averageRating: 4.8,
  totalReviews: 124,
  flaggedCount: 1,
  totalCount: 124,
  reviews: [
    {
      id: 'rv1',
      reviewerName: 'Mariam Ahmed',
      rating: 5,
      createdAt: '2023-10-12',
      productName: 'Speckled Earth Mug',
      productCode: '#MUG-042',
      body: "It's beautiful in person! It holds heat really well and feels sturdy but not heavy. I love the way the speckled glaze looks under the morning sun.",
      status: 'published',
      replied: false,
    },
    {
      id: 'rv2',
      reviewerName: 'Omar Khaled',
      rating: 4,
      createdAt: '2023-10-10',
      productName: 'Woven Indigo Basket',
      productCode: '#BSK-881',
      body: 'Excellent quality weaving. Docked one star because shipping took a couple of days longer than expected, but the product itself is flawless.',
      status: 'published',
      replied: true,
    },
    {
      id: 'rv3',
      reviewerName: 'Sara J.',
      rating: 1,
      createdAt: '2023-10-05',
      productName: 'Terra Cotta Vase',
      productCode: '#VSE-112',
      body: 'This listing is spam and the photos are stolen from another shop.',
      status: 'flagged',
      replied: false,
    },
  ],
}

export async function fetchReviews(): Promise<ReviewsData> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return MOCK_REVIEWS
}
