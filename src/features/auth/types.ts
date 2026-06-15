/** Roles recognised by the admins app. Buyers (`user`) are not allowed in. */
export const ROLES = {
  SUPERADMIN: 'superadmin',
  PROVIDER: 'provider',
  USER: 'user',
} as const

export type Role = (typeof ROLES)[keyof typeof ROLES]

/** Roles that may enter the admins app, mapped to their landing route. */
export const ROLE_HOME: Record<Role, string> = {
  [ROLES.SUPERADMIN]: '/admin',
  [ROLES.PROVIDER]: '/provider',
  [ROLES.USER]: '/login', // rejected; never actually routed here
}

export function isAdminRole(role: Role | null): role is 'superadmin' | 'provider' {
  return role === ROLES.SUPERADMIN || role === ROLES.PROVIDER
}

export function parseRole(value: unknown): Role | null {
  return value === ROLES.SUPERADMIN || value === ROLES.PROVIDER || value === ROLES.USER
    ? value
    : null
}
