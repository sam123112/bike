import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export type BadgeVariant = 'neutral' | 'dark' | 'accent' | 'success' | 'warning' | 'error'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  dot?: boolean
}

const variantClasses: Record<BadgeVariant, string> = {
  neutral: 'bg-bike-bg text-bike-text border-bike-border',
  dark: 'bg-bike-black text-bike-white border-bike-black',
  accent: 'bg-bike-green text-bike-black border-[#9fd937]',
  success: 'bg-[#ecfdf3] text-[#15803d] border-[#bbf7d0]',
  warning: 'bg-[#fffbeb] text-[#b45309] border-[#fde68a]',
  error: 'bg-[#fef2f2] text-[#b91c1c] border-[#fecaca]',
}

const dotClasses: Record<BadgeVariant, string> = {
  neutral: 'bg-bike-muted',
  dark: 'bg-bike-green',
  accent: 'bg-bike-black',
  success: 'bg-bike-success',
  warning: 'bg-bike-warning',
  error: 'bg-bike-error',
}

export function Badge({
  variant = 'neutral',
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap',
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {dot && <span className={cn('h-1.5 w-1.5 rounded-full', dotClasses[variant])} />}
      {children}
    </span>
  )
}
