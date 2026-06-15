import { Navigate, Outlet } from 'react-router-dom'
import { FullPageLoader } from '@/components/ui/FullPageLoader'
import { useAuth } from '../context/useAuth'
import { isAdminRole, ROLE_HOME, type Role } from '../types'

/** Gate by role. Wrong-but-valid admins are sent to their own home; others to login. */
export function RequireRole({ allow }: { allow: Role[] }) {
  const { session, role, loading } = useAuth()
  if (loading) return <FullPageLoader />
  if (!session) return <Navigate to="/login" replace />
  if (!role || !allow.includes(role)) {
    return <Navigate to={isAdminRole(role) ? ROLE_HOME[role] : '/login'} replace />
  }
  return <Outlet />
}
