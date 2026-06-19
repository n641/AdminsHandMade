/** Locale-aware formatting helpers. Pass `i18n.language` as the locale. */

export function formatNumber(value: number, locale: string): string {
  return new Intl.NumberFormat(locale).format(value)
}

/** Money with two fraction digits, e.g. "450.00" / "3,200.00". */
export function formatMoney(value: number, locale: string): string {
  return new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value)
}

/** Short month label from an ISO date, e.g. "Jan" / "ينا". */
export function formatMonthShort(iso: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, { month: 'short' }).format(new Date(iso))
}

/** Calendar date, e.g. "Oct 24, 2023". */
export function formatDate(iso: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric', year: 'numeric' }).format(
    new Date(iso),
  )
}

/** Activity timestamp, e.g. "Oct 12, 2024 · 14:20". */
export function formatActivityDate(iso: string, locale: string): string {
  const date = new Date(iso)
  const day = new Intl.DateTimeFormat(locale, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
  const time = new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date)
  return `${day} · ${time}`
}
