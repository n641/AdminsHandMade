import { useQuery } from '@tanstack/react-query'
import { fetchApplications } from '../api/applicationsApi'

export const applicationsKey = ['super-admin', 'applications'] as const

export function useApplications() {
  return useQuery({ queryKey: applicationsKey, queryFn: fetchApplications })
}
