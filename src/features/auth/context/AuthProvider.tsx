import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'
import { getUserRole, signOut as apiSignOut } from '../api/authApi'
import type { Role } from '../types'
import { AuthContext, type AuthContextValue } from './auth-context'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [initialized, setInitialized] = useState(false)
  const [fetchedRole, setFetchedRole] = useState<Role | null>(null)
  const [roleResolvedFor, setRoleResolvedFor] = useState<string | null>(null)
  const [isPasswordRecovery, setIsPasswordRecovery] = useState(false)

  const userId = session?.user.id ?? null

  // Bootstrap the session and subscribe to auth changes. The listener only does
  // synchronous state updates — calling another Supabase method here can deadlock
  // the auth client, so role fetching happens in the effect below instead.
  useEffect(() => {
    let active = true

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return
      setSession(data.session)
      setInitialized(true)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, nextSession) => {
      setSession(nextSession)
      if (event === 'PASSWORD_RECOVERY') setIsPasswordRecovery(true)
      if (event === 'SIGNED_OUT') setIsPasswordRecovery(false)
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  // Resolve the role whenever the signed-in user changes. (When signed out, the
  // exposed `role` is derived to null below — no setState needed here.)
  useEffect(() => {
    if (!userId) return
    let active = true
    getUserRole(userId)
      .then((resolved) => {
        if (active) setFetchedRole(resolved)
      })
      .catch(() => {
        if (active) setFetchedRole(null)
      })
      .finally(() => {
        if (active) setRoleResolvedFor(userId)
      })
    return () => {
      active = false
    }
  }, [userId])

  const signOut = useCallback(async () => {
    await apiSignOut()
  }, [])

  const role = userId ? fetchedRole : null

  // Loading until the first session check resolves and, when signed in, the role
  // for the current user has been looked up — so guards never bounce on refresh.
  const roleSettled = userId === null || roleResolvedFor === userId
  const loading = !initialized || !roleSettled

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      user: session?.user ?? null,
      role,
      loading,
      isPasswordRecovery,
      signOut,
    }),
    [session, role, loading, isPasswordRecovery, signOut],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
