import { createContext } from 'react'
import type { Session, User } from '@supabase/supabase-js'
import type { Role } from '../types'

export interface AuthContextValue {
  session: Session | null
  user: User | null
  /** Resolved from `profiles.role`; null while loading or for unknown roles. */
  role: Role | null
  /** True until the initial session check and (if signed in) the role lookup settle. */
  loading: boolean
  /** True after a PASSWORD_RECOVERY event — i.e. the user arrived via a reset link. */
  isPasswordRecovery: boolean
  signOut: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)
