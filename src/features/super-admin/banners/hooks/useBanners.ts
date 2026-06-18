import { useQuery } from '@tanstack/react-query'
import { fetchBanners } from '../api/bannersApi'

export const bannersKey = ['super-admin', 'banners'] as const

export function useBanners() {
  return useQuery({ queryKey: bannersKey, queryFn: fetchBanners })
}
