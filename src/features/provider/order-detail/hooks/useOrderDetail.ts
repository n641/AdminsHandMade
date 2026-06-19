import { useQuery } from '@tanstack/react-query'
import { fetchOrderDetail } from '../api/orderDetailApi'

export function useOrderDetail(orderId: string) {
  return useQuery({
    queryKey: ['provider', 'order', orderId] as const,
    queryFn: () => fetchOrderDetail(),
  })
}
