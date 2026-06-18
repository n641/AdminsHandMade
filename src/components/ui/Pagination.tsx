import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/cn'

interface PaginationProps {
  /** Pre-formatted summary, e.g. "Showing 1–10 of 1,240". */
  summary: string
  totalPages: number
  current?: number
  prevLabel: string
  nextLabel: string
  onPageChange?: (page: number) => void
}

function buildPages(total: number, current: number): Array<number | 'ellipsis'> {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1)
  const pages = new Set<number>([1, 2, 3, current - 1, current, current + 1, total])
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b)
  const out: Array<number | 'ellipsis'> = []
  let prev = 0
  for (const p of sorted) {
    if (p - prev > 1) out.push('ellipsis')
    out.push(p)
    prev = p
  }
  return out
}

/** Visual pager for tables (footer summary + page buttons). Wire `onPageChange` to integrate. */
export function Pagination({ summary, totalPages, current = 1, prevLabel, nextLabel, onPageChange }: PaginationProps) {
  const pages = buildPages(totalPages, current)
  const btn = 'flex size-9 items-center justify-center rounded-full text-sm font-semibold transition-colors'

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line-soft/60 bg-blush/30 px-6 py-4">
      <p className="text-sm text-ink-muted">{summary}</p>
      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label={prevLabel}
          disabled={current <= 1}
          onClick={() => onPageChange?.(current - 1)}
          className={cn(btn, 'text-ink-muted hover:bg-blush disabled:opacity-40')}
        >
          <ChevronLeft className="size-4 rtl:rotate-180" aria-hidden />
        </button>
        {pages.map((page, i) =>
          page === 'ellipsis' ? (
            <span key={`e${i}`} className="px-1 text-ink-muted/60">
              …
            </span>
          ) : (
            <button
              key={page}
              type="button"
              aria-current={page === current ? 'page' : undefined}
              onClick={() => onPageChange?.(page)}
              className={cn(
                btn,
                page === current ? 'bg-brand text-white' : 'text-ink-muted hover:bg-blush',
              )}
            >
              {page}
            </button>
          ),
        )}
        <button
          type="button"
          aria-label={nextLabel}
          disabled={current >= totalPages}
          onClick={() => onPageChange?.(current + 1)}
          className={cn(btn, 'text-ink-muted hover:bg-blush disabled:opacity-40')}
        >
          <ChevronRight className="size-4 rtl:rotate-180" aria-hidden />
        </button>
      </div>
    </div>
  )
}
