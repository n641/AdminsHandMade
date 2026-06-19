/**
 * Notifications data contract (provider).
 *
 * Not a Figma screen — built to back the top-bar bell. Shaped after a generic
 * `notifications` row so the mock can be swapped for a Supabase query / realtime
 * subscription scoped to the signed-in provider.
 */

export type NotificationType =
  | 'new_order'
  | 'receipt_uploaded'
  | 'new_review'
  | 'out_of_stock'
  | 'payment_verified'
  | 'announcement'

export interface ProviderNotification {
  id: string
  type: NotificationType
  /** i18n interpolation values for the title/body (e.g. order ref, product name). */
  params: Record<string, string | number>
  createdAt: string
  read: boolean
  /** Optional in-app destination when the row is activated. */
  href?: string
}

export interface NotificationsData {
  notifications: ProviderNotification[]
  unreadCount: number
}
