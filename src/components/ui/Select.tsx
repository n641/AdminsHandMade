import { ChevronDown } from 'lucide-react'
import type { SelectHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export interface SelectOption {
  value: string
  label: string
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  /** Accessible name (use a visible <label> alongside for forms). */
  label: string
  options: SelectOption[]
  placeholder?: string
  /** Classes for the wrapper — controls width/layout (e.g. `w-40`, `w-full`). */
  className?: string
  /** Classes for the <select> — overrides fill/radius (e.g. `rounded-input bg-field`). */
  selectClassName?: string
}

/**
 * Styled native select (accessible, RTL-aware chevron). Defaults to the pill
 * filter style. Size it via `className` on the wrapper; restyle the control via
 * `selectClassName` (e.g. `rounded-input bg-field` for form fields).
 */
export function Select({ label, options, placeholder, className, selectClassName, ...props }: SelectProps) {
  return (
    <div className={cn('relative', className)}>
      <select
        aria-label={label}
        className={cn(
          'w-full appearance-none rounded-full border border-line bg-blush py-2 pe-10 ps-4 text-sm text-ink outline-none transition-colors focus:border-brand',
          selectClassName,
        )}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted/60"
        aria-hidden
      />
    </div>
  )
}
