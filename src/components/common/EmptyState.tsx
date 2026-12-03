import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export interface EmptyStateProps {
  icon?: ReactNode
  title: string
  description: string
  action?: ReactNode
  className?: string
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-xl border border-dashed border-bike-border bg-bike-white px-6 py-10 text-center',
        className,
      )}
    >
      {icon && (
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-bike-bg text-bike-black">
          {icon}
        </div>
      )}
      <h3 className="text-base font-semibold text-bike-text">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-bike-muted">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
