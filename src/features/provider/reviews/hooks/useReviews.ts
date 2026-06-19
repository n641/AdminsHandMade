import { useQuery } from '@tanstack/react-query'
import { fetchReviews } from '../api/reviewsApi'

export const reviewsKey = ['provider', 'reviews'] as const

export function useReviews() {
  return useQuery({ queryKey: reviewsKey, queryFn: fetchReviews })
}
