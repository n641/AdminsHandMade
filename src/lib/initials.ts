/** Two-letter initials from a name or email, for avatar fallbacks. */
export function initials(value: string | null | undefined): string {
  if (!value) return '?'
  const name = value.includes('@') ? value.split('@')[0] : value
  const parts = name.split(/[\s._-]+/).filter(Boolean)
  const letters = parts.length > 1 ? parts[0][0] + parts[1][0] : name.slice(0, 2)
  return letters.toUpperCase()
}
