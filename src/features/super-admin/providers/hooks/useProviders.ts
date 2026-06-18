import { useQuery } from '@tanstack/react-query'
import { fetchProviders } from '../api/providersApi'

export const providersKey = ['super-admin', 'providers'] as const

export function useProviders() {
  return useQuery({ queryKey: providersKey, queryFn: fetchProviders })
}
