import { LogOut } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/features/auth/context/useAuth'

/**
 * Temporary landing for each role so Phase 1 role-routing is verifiable.
 * Replaced by the real Provider / Super Admin layouts in Phases 2–3.
 */
export function PlaceholderPage({ title }: { title: string }) {
  const { user, role, signOut } = useAuth()
  return (
    <div className="flex min-h-svh items-center justify-center bg-canvas p-6">
      <div className="w-full max-w-md rounded-card bg-surface p-10 text-center shadow-card">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand">{title}</p>
        <h1 className="mt-2 text-2xl font-bold text-ink">You're signed in</h1>
        <p className="mt-2 break-all text-ink-muted">
          {user?.email}
          {role ? ` · ${role}` : ''}
        </p>
        <Button
          variant="brand"
          className="mx-auto mt-8 w-auto px-8 text-base"
          trailingIcon={<LogOut className="size-4 rtl:rotate-180" aria-hidden />}
          onClick={() => void signOut()}
        >
          Log out
        </Button>
      </div>
    </div>
  )
}
