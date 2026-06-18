/** Users Management (SA-6) data contract. Shaped after `profiles` + auth users. */

export type UserRole = 'provider' | 'buyer' | 'superadmin'
export type UserStatus = 'active' | 'suspended'

export interface UserRow {
  id: string
  name: string
  email: string
  role: UserRole
  status: UserStatus
  joinedAt: string
  avatarUrl?: string | null
}

export interface UsersStats {
  totalUsers: number
  totalUsersChangePct: number
  activeProviders: number
  verifiedBuyers: number
  retentionRate: number
  suspendedAccounts: number
}

export interface UsersData {
  stats: UsersStats
  users: UserRow[]
  totalCount: number
}
