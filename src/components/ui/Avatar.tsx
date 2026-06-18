import { cn } from '@/lib/cn'
import { initials } from '@/lib/initials'

interface AvatarProps {
  name: string
  src?: string | null
  /** Tailwind classes for fill/text/size, e.g. `bg-mint/30 text-teal-ink size-10`. */
  className?: string
}

/** Round avatar: photo when `src` is set, otherwise initials on a tinted circle. */
export function Avatar({ name, src, className }: AvatarProps) {
  return (
    <span
      className={cn(
        'inline-flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand/10 text-xs font-bold text-brand',
        className,
      )}
      aria-hidden
    >
      {src ? (
        <img src={src} alt="" className="size-full object-cover" />
      ) : (
        initials(name)
      )}
    </span>
  )
}
