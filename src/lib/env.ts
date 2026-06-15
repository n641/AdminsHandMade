/**
 * Validated environment access. Fails fast at startup with a clear message
 * instead of surfacing a cryptic "supabaseUrl is required" deep in a request.
 */
const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!url || !anonKey) {
  throw new Error(
    'Missing Supabase environment variables. Copy .env.example to .env and set ' +
      'VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.',
  )
}

export const env = {
  supabaseUrl: url,
  supabaseAnonKey: anonKey,
} as const
