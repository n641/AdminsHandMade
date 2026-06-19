import { useQuery } from '@tanstack/react-query'
import { fetchProviderOrders } from '../api/ordersApi'

export const providerOrdersKey = ['provider', 'orders'] as const

export function useProviderOrders() {
  return useQuery({ queryKey: providerOrdersKey, queryFn: fetchProviderOrders })
}
