import { cn } from '@/lib/cn'

/** Inline, already-localized form-level error banner. */
export function FormError({ message, className }: { message: string; className?: string }) {
  return (
    <p
      role="alert"
      className={cn(
        'rounded-field bg-danger-surface px-4 py-3 text-center text-sm text-danger',
        className,
      )}
    >
      {message}
    </p>
  )
}
