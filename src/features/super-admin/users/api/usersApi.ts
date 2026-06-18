import type { UsersData } from '../types'

/** INTEGRATION SEAM — Users. Replace with a Supabase query over `profiles`/auth users. */
const MOCK_USERS: UsersData = {
  stats: {
    totalUsers: 12842,
    totalUsersChangePct: 12,
    activeProviders: 432,
    verifiedBuyers: 11920,
    retentionRate: 94,
    suspendedAccounts: 18,
  },
  totalCount: 12842,
  users: [
    { id: 'u1', name: 'Ziad Mansour', email: 'ziad.m@example.com', role: 'provider', status: 'active', joinedAt: '2023-10-12' },
    { id: 'u2', name: 'Laila Ibrahim', email: 'laila.creative@art.eg', role: 'buyer', status: 'active', joinedAt: '2023-11-04' },
    { id: 'u3', name: 'Tarek Hassan', email: 't.hassan@handmade.com', role: 'superadmin', status: 'active', joinedAt: '2023-01-15' },
    { id: 'u4', name: 'Mona Khalil', email: 'mona.k@test.com', role: 'provider', status: 'suspended', joinedAt: '2024-02-28' },
  ],
}

export async function fetchUsers(): Promise<UsersData> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return MOCK_USERS
}
