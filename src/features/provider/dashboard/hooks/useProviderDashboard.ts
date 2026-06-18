import { useQuery } from '@tanstack/react-query'
import { fetchProviderDashboard } from '../api/dashboardApi'

export const providerDashboardKey = ['provider', 'dashboard'] as const

/** Loads the provider's dashboard aggregate. Swap the queryFn's data source to integrate. */
export function useProviderDashboard() {
  return useQuery({
    queryKey: providerDashboardKey,
    queryFn: fetchProviderDashboard,
  })
}
