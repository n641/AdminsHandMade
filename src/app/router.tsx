import { createBrowserRouter, Navigate } from 'react-router-dom'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { ForgotPasswordPage } from '@/features/auth/pages/ForgotPasswordPage'
import { ResetPasswordPage } from '@/features/auth/pages/ResetPasswordPage'
import { RedirectIfAuthenticated } from '@/features/auth/guards/RedirectIfAuthenticated'
import { RequireRole } from '@/features/auth/guards/RequireRole'
import { ROLES } from '@/features/auth/types'
import { AdminLayout } from '@/components/layout/AdminLayout'
import { PlaceholderSection } from '@/components/layout/PlaceholderSection'
import { DashboardPage } from '@/features/super-admin/dashboard/DashboardPage'
import { OrdersPage } from '@/features/super-admin/orders/OrdersPage'
import { ProvidersPage } from '@/features/super-admin/providers/ProvidersPage'
import { CreateProviderPage } from '@/features/super-admin/providers/CreateProviderPage'
import { ApplicationsPage } from '@/features/super-admin/applications/ApplicationsPage'
import { CategoriesPage } from '@/features/super-admin/categories/CategoriesPage'
import { BannersPage } from '@/features/super-admin/banners/BannersPage'
import { UsersPage } from '@/features/super-admin/users/UsersPage'
import { ProviderLayout } from '@/features/provider/ProviderLayout'
import { DashboardPage as ProviderDashboardPage } from '@/features/provider/dashboard/DashboardPage'
import { ProductsPage } from '@/features/provider/products/ProductsPage'
import { OrdersPage as ProviderOrdersPage } from '@/features/provider/orders/OrdersPage'
import { OrderDetailPage } from '@/features/provider/order-detail/OrderDetailPage'
import { ProductFormPage } from '@/features/provider/product-form/ProductFormPage'
import { PaymentsPage } from '@/features/provider/payments/PaymentsPage'
import { ReviewsPage } from '@/features/provider/reviews/ReviewsPage'
import { StoreSettingsPage } from '@/features/provider/store-settings/StoreSettingsPage'
import { NotificationsPage } from '@/features/provider/notifications/NotificationsPage'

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
    children: [
      {
        path: '/admin',
        element: <AdminLayout />,
        children: [
          { index: true, element: <Navigate to="dashboard" replace /> },
          { path: 'dashboard', element: <DashboardPage /> },
          { path: 'orders', element: <OrdersPage /> },
          { path: 'payments', element: <PlaceholderSection titleKey="nav.payments" /> },
          { path: 'providers', element: <ProvidersPage /> },
          { path: 'providers/new', element: <CreateProviderPage /> },
          { path: 'applications', element: <ApplicationsPage /> },
          { path: 'categories', element: <CategoriesPage /> },
          { path: 'banners', element: <BannersPage /> },
          { path: 'users', element: <UsersPage /> },
          { path: 'settings', element: <PlaceholderSection titleKey="nav.settings" /> },
          { path: '*', element: <Navigate to="/admin/dashboard" replace /> },
        ],
      },
    ],
  },
  {
    element: <RequireRole allow={[ROLES.PROVIDER]} />,
    children: [
      {
        path: '/provider',
        element: <ProviderLayout />,
        children: [
          { index: true, element: <Navigate to="dashboard" replace /> },
          { path: 'dashboard', element: <ProviderDashboardPage /> },
          { path: 'products', element: <ProductsPage /> },
          { path: 'products/new', element: <ProductFormPage /> },
          { path: 'products/:productId/edit', element: <ProductFormPage /> },
          { path: 'orders', element: <ProviderOrdersPage /> },
          { path: 'orders/:orderId', element: <OrderDetailPage /> },
          { path: 'payments', element: <PaymentsPage /> },
          { path: 'reviews', element: <ReviewsPage /> },
          { path: 'settings', element: <StoreSettingsPage /> },
          { path: 'notifications', element: <NotificationsPage /> },
          { path: 'help', element: <PlaceholderSection ns="provider" titleKey="sidebar.help" /> },
          { path: '*', element: <Navigate to="/provider/dashboard" replace /> },
        ],
      },
    ],
  },
  { path: '/', element: <Navigate to="/login" replace /> },
  { path: '*', element: <Navigate to="/login" replace /> },
])
