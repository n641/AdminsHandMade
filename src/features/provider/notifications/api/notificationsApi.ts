import type { NotificationsData } from '../types'

/**
 * INTEGRATION SEAM — Notifications. Replace with a Supabase query (or realtime
 * subscription) on `notifications` for the signed-in provider. Mark-as-read
 * actions update `notifications.read_at`.
 */
const MOCK_NOTIFICATIONS: NotificationsData = {
  unreadCount: 3,
  notifications: [
    { id: 'n1', type: 'new_order', params: { ref: '#HM-9021', buyer: 'Mona Bakir' }, createdAt: '2024-10-24T14:20:00', read: false, href: '/provider/orders/o1' },
    { id: 'n2', type: 'receipt_uploaded', params: { ref: '#HM-8902' }, createdAt: '2024-10-24T11:05:00', read: false, href: '/provider/payments' },
    { id: 'n3', type: 'new_review', params: { product: 'Speckled Earth Mug', rating: 5 }, createdAt: '2024-10-24T09:40:00', read: false, href: '/provider/reviews' },
    { id: 'n4', type: 'out_of_stock', params: { product: 'Woven Area Rug' }, createdAt: '2024-10-23T18:00:00', read: true, href: '/provider/products' },
    { id: 'n5', type: 'payment_verified', params: { ref: '#HM-8895' }, createdAt: '2024-10-23T16:30:00', read: true },
    { id: 'n6', type: 'announcement', params: { title: 'Eid sale starts Nov 1' }, createdAt: '2024-10-22T10:00:00', read: true },
  ],
}

export async function fetchNotifications(): Promise<NotificationsData> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return MOCK_NOTIFICATIONS
}
