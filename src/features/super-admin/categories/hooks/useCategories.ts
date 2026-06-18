import { useQuery } from '@tanstack/react-query'
import { fetchCategories } from '../api/categoriesApi'

export const categoriesKey = ['super-admin', 'categories'] as const

export function useCategories() {
  return useQuery({ queryKey: categoriesKey, queryFn: fetchCategories })
}
