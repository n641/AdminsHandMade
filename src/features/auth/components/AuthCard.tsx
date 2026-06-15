import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** White rounded surface that holds an auth form. Override radius/padding per screen. */
export function AuthCard({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn('w-full max-w-[448px] rounded-card bg-surface p-8 shadow-card', className)}>
      {children}
    </div>
  )
}
