import { Search } from 'lucide-react'
import type { InputHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

interface SearchInputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Accessible name (the field has no visible label). */
  label: string
}

/** Pill search field used inside in-page filter bars. */
export function SearchInput({ label, className, ...props }: SearchInputProps) {
  return (
    <label className={cn('flex items-center gap-2 rounded-full border border-line bg-blush px-4 py-2', className)}>
      <Search className="size-4 shrink-0 text-ink-muted/60" aria-hidden />
      <input
        type="search"
        aria-label={label}
        className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-muted/50"
        {...props}
      />
    </label>
  )
}
