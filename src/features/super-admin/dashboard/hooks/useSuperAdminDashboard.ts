import { useQuery } from '@tanstack/react-query'
import { fetchSuperAdminDashboard } from '../api/dashboardApi'

export const superAdminDashboardKey = ['super-admin', 'dashboard'] as const

/** Loads the Super Admin dashboard aggregate. Swap the queryFn's data source to integrate. */
export function useSuperAdminDashboard() {
  return useQuery({
    queryKey: superAdminDashboardKey,
    queryFn: fetchSuperAdminDashboard,
  })
}
