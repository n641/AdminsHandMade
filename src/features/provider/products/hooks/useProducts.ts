import { useQuery } from '@tanstack/react-query'
import { fetchProducts } from '../api/productsApi'

export const productsKey = ['provider', 'products'] as const

export function useProducts() {
  return useQuery({ queryKey: productsKey, queryFn: fetchProducts })
}
