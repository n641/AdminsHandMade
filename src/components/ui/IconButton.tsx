import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible name — icon buttons have no visible label. */
  label: string
  children: ReactNode
}

/** Circular, ghost icon button used in the top app bar. */
export function IconButton({ label, className, children, type = 'button', ...props }: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={cn(
        'flex size-10 items-center justify-center rounded-full text-ink-muted',
        'transition-colors hover:bg-blush focus-visible:bg-blush',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
