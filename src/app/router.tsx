import { createBrowserRouter, Navigate } from 'react-router-dom'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { ForgotPasswordPage } from '@/features/auth/pages/ForgotPasswordPage'
import { ResetPasswordPage } from '@/features/auth/pages/ResetPasswordPage'
import { RedirectIfAuthenticated } from '@/features/auth/guards/RedirectIfAuthenticated'
import { RequireRole } from '@/features/auth/guards/RequireRole'
import { ROLES } from '@/features/auth/types'
import { PlaceholderPage } from '@/features/dashboard/PlaceholderPage'

export const router = createBrowserRouter([
  {
    // Signed-in admins are redirected away from these screens.
    element: <RedirectIfAuthenticated />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/forgot-password', element: <ForgotPasswordPage /> },
    ],
  },
  // Reset is reachable while holding a recovery session, so it is not redirected.
  { path: '/reset-password', element: <ResetPasswordPage /> },
  {
    element: <RequireRole allow={[ROLES.SUPERADMIN]} />,
    children: [{ path: '/admin/*', element: <PlaceholderPage title="Super Admin" /> }],
  },
  {
    element: <RequireRole allow={[ROLES.PROVIDER]} />,
    children: [{ path: '/provider/*', element: <PlaceholderPage title="Provider" /> }],
  },
  { path: '/', element: <Navigate to="/login" replace /> },
  { path: '*', element: <Navigate to="/login" replace /> },
])
