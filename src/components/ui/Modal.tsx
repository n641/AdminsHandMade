import { X } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  /** Accessible name for the close button. */
  closeLabel: string
  children: ReactNode
  /** Action row pinned to the bottom (e.g. Cancel / Save). */
  footer?: ReactNode
  className?: string
}

/** Centered dialog with a dimmed backdrop. Closes on Esc and backdrop click. */
export function Modal({ open, onClose, title, closeLabel, children, footer, className }: ModalProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-hidden
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-ink/40 backdrop-blur-sm"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn('relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-card bg-surface p-6 shadow-card', className)}
      >
        <div className="flex items-center justify-between pb-4">
          <h2 className="text-xl font-bold text-ink">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="flex size-8 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-blush"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>
        {children}
        {footer && <div className="flex justify-end gap-3 pt-6">{footer}</div>}
      </div>
    </div>
  )
}
