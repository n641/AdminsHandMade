import { Navigate, Outlet } from 'react-router-dom'
import { FullPageLoader } from '@/components/ui/FullPageLoader'
import { useAuth } from '../context/useAuth'
import { isAdminRole, ROLE_HOME } from '../types'

/**
 * Keeps already-signed-in admins out of the login / forgot screens. Keys off the
 * admin *role* (not a bare session) so a lingering buyer session doesn't bounce
 * between the guard and the login page.
 */
export function RedirectIfAuthenticated() {
  const { role, loading } = useAuth()
  if (loading) return <FullPageLoader />
  if (isAdminRole(role)) return <Navigate to={ROLE_HOME[role]} replace />
  return <Outlet />
}
