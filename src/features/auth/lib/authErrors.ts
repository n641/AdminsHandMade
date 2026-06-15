import { isAuthApiError } from '@supabase/supabase-js'

/** Map a Supabase auth error to an i18n key in the `auth.errors` namespace. */
export function getAuthErrorKey(error: unknown): string {
  if (isAuthApiError(error)) {
    switch (error.code) {
      case 'invalid_credentials':
      case 'invalid_grant':
        return 'errors.invalidCredentials'
      case 'over_request_rate_limit':
      case 'over_email_send_rate_limit':
        return 'errors.rateLimited'
    }
    if (error.status === 429) return 'errors.rateLimited'
  }
  return 'errors.generic'
}
