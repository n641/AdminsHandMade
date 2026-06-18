import type { Ref, TextareaHTMLAttributes } from 'react'
import { useId } from 'react'
import { cn } from '@/lib/cn'

interface TextareaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  error?: string
  /** Italic helper line shown when there's no error. */
  hint?: string
  ref?: Ref<HTMLTextAreaElement>
}

export function TextareaField({ label, error, hint, id, className, ref, ...props }: TextareaFieldProps) {
  const generated = useId()
  const fieldId = id ?? generated
  const errorId = `${fieldId}-error`

  return (
    <div className={cn('flex w-full flex-col gap-1', className)}>
      <label htmlFor={fieldId} className="px-2 text-sm font-semibold tracking-[0.14px] text-ink-muted">
        {label}
      </label>
      <textarea
        id={fieldId}
        ref={ref}
        rows={3}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'w-full rounded-input border border-line bg-field px-4 py-3 text-base text-ink',
          'placeholder:text-placeholder outline-none transition-colors focus:border-brand',
          error && 'border-danger focus:border-danger',
        )}
        {...props}
      />
      {hint && !error && <p className="px-2 text-xs italic text-ink-muted">{hint}</p>}
      {error && (
        <p id={errorId} role="alert" className="px-2 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
