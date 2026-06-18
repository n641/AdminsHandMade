import { useQuery } from '@tanstack/react-query'
import { fetchUsers } from '../api/usersApi'

export const usersKey = ['super-admin', 'users'] as const

export function useUsers() {
  return useQuery({ queryKey: usersKey, queryFn: fetchUsers })
}
