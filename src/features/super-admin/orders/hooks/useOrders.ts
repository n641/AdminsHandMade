import { useQuery } from '@tanstack/react-query'
import { fetchOrders } from '../api/ordersApi'

export const ordersKey = ['super-admin', 'orders'] as const

export function useOrders() {
  return useQuery({ queryKey: ordersKey, queryFn: fetchOrders })
}
