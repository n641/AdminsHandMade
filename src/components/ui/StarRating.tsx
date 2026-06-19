import { Star } from 'lucide-react'
import { cn } from '@/lib/cn'

/** Read-only 5-star rating display. */
export function StarRating({ value, max = 5, className }: { value: number; max?: number; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-0.5', className)} role="img" aria-label={`${value}/${max}`}>
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          className={cn('size-4', i < value ? 'fill-warning text-warning' : 'fill-transparent text-line')}
          aria-hidden
        />
      ))}
    </span>
  )
}
