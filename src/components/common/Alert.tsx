import type { ReactNode } from 'react'
import { AlertCircle, CheckCircle2, Info, TriangleAlert } from 'lucide-react'
import { cn } from '@/lib/cn'

export type AlertVariant = 'info' | 'success' | 'warning' | 'error'

export interface AlertProps {
  variant?: AlertVariant
  title?: string
  children: ReactNode
  action?: ReactNode
  className?: string
}

const styles: Record<AlertVariant, { wrapper: string; icon: typeof Info }> = {
  info: {
    wrapper: 'bg-bike-white border-bike-border text-bike-text',
    icon: Info,
  },
  success: {
    wrapper: 'bg-[#ecfdf3] border-[#bbf7d0] text-[#14532d]',
    icon: CheckCircle2,
  },
  warning: {
    wrapper: 'bg-[#fffbeb] border-[#fde68a] text-[#78350f]',
    icon: TriangleAlert,
  },
  error: {
    wrapper: 'bg-[#fef2f2] border-[#fecaca] text-[#7f1d1d]',
    icon: AlertCircle,
  },
}

export function Alert({ variant = 'info', title, children, action, className }: AlertProps) {
  const { wrapper, icon: Icon } = styles[variant]

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={cn(
        'flex flex-col sm:flex-row sm:items-start justify-between gap-3 rounded-xl border px-4 py-3.5 text-sm',
        wrapper,
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <Icon className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
        <div className="space-y-0.5">
          {title && <p className="font-semibold">{title}</p>}
          <div className="text-sm opacity-90">{children}</div>
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
