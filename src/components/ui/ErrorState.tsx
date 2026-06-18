import { AlertTriangle } from 'lucide-react'
import { Card } from './Card'
import { Button } from './Button'

/** Centered error card with an optional retry, shared across data screens. */
export function ErrorState({
  title,
  message,
  retryLabel,
  onRetry,
}: {
  title: string
  message: string
  retryLabel?: string
  onRetry?: () => void
}) {
  return (
    <Card className="mx-auto mt-10 max-w-md p-10 text-center">
      <AlertTriangle className="mx-auto size-10 text-brand" aria-hidden />
      <h2 className="mt-4 text-xl font-bold text-ink">{title}</h2>
      <p className="mt-2 text-ink-muted">{message}</p>
      {onRetry && retryLabel && (
        <Button variant="brand" className="mx-auto mt-6 w-auto px-8" onClick={onRetry}>
          {retryLabel}
        </Button>
      )}
    </Card>
  )
}
