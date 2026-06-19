import { useQuery } from '@tanstack/react-query'
import { fetchStoreSettings } from '../api/storeSettingsApi'

export const storeSettingsKey = ['provider', 'store-settings'] as const

export function useStoreSettings() {
  return useQuery({ queryKey: storeSettingsKey, queryFn: fetchStoreSettings })
}
