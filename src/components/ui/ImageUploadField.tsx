import { Image as ImageIcon } from 'lucide-react'
import type { InputHTMLAttributes } from 'react'
import { useId } from 'react'
import { cn } from '@/lib/cn'

interface ImageUploadFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  /** Dashed-box helper text. */
  hint?: string
  previewUrl?: string | null
}

/** Dashed drop-zone style file input for images (preview when `previewUrl` is set). */
export function ImageUploadField({ label, hint, previewUrl, id, className, ...props }: ImageUploadFieldProps) {
  const generated = useId()
  const fieldId = id ?? generated
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <span className="px-2 text-sm font-semibold tracking-[0.14px] text-ink-muted">{label}</span>
      <label
        htmlFor={fieldId}
        className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-input border-2 border-dashed border-line bg-field px-4 py-6 text-center text-ink-muted transition-colors hover:border-brand"
      >
        {previewUrl ? (
          <img src={previewUrl} alt="" className="size-16 rounded-xl object-cover" />
        ) : (
          <ImageIcon className="size-6" aria-hidden />
        )}
        {hint && <span className="text-sm">{hint}</span>}
      </label>
      <input id={fieldId} type="file" accept="image/*" className="sr-only" {...props} />
    </div>
  )
}
