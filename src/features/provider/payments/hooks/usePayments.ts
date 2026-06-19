import { useQuery } from '@tanstack/react-query'
import { fetchPayments } from '../api/paymentsApi'

export const paymentsKey = ['provider', 'payments'] as const

export function usePayments() {
  return useQuery({ queryKey: paymentsKey, queryFn: fetchPayments })
}
