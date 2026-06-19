import { useQuery } from '@tanstack/react-query'
import { fetchNotifications } from '../api/notificationsApi'

export const notificationsKey = ['provider', 'notifications'] as const

/**
 * Shared by the page and the top-bar bell — TanStack Query dedupes on the key,
 * so both read one cached fetch (the bell only needs `data.unreadCount`).
 */
export function useNotifications() {
  return useQuery({ queryKey: notificationsKey, queryFn: fetchNotifications })
}
