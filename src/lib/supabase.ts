import { createClient } from '@supabase/supabase-js'
import { env } from './env'

/**
 * Browser Supabase client for the admins SPA.
 *
 * - `persistSession` + `autoRefreshToken`: keep the admin logged in across reloads.
 * - `detectSessionInUrl` + `flowType: 'pkce'`: needed for the password-recovery
 *   link. The reset email lands on `/reset-password?code=…`; the SDK exchanges
 *   that code for a session automatically on load. PKCE requires the link to be
 *   opened in the same browser that requested it.
 *
 * NOTE: register the reset-password URL under Auth → URL Configuration → Redirect
 * URLs in the Supabase dashboard, or the recovery link will silently fail.
 *
 * Once Plan 1 types are generated (`supabase gen types typescript`), pass them as
 * `createClient<Database>(…)` to get a fully typed client.
 */
export const supabase = createClient(env.supabaseUrl, env.supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    flowType: 'pkce',
  },
})
