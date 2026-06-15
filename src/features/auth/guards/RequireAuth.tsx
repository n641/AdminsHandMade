import { Navigate, Outlet } from 'react-router-dom'
import { FullPageLoader } from '@/components/ui/FullPageLoader'
import { useAuth } from '../context/useAuth'

/** Gate for any authenticated area. Waits for the session check before deciding. */
export function RequireAuth() {
  const { session, loading } = useAuth()
  if (loading) return <FullPageLoader />
  if (!session) return <Navigate to="/login" replace />
  return <Outlet />
}
