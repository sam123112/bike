import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  helperText?: string
  error?: string
  leftSlot?: ReactNode
  rightSlot?: ReactNode
  containerClassName?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    helperText,
    error,
    leftSlot,
    rightSlot,
    id,
    className,
    containerClassName,
    required,
    ...props
  },
  ref,
) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const feedbackId = `${inputId}-feedback`

  return (
    <div className={cn('flex flex-col gap-1.5', containerClassName)}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-bike-text">
          {label}
          {required && (
            <span className="ml-0.5 text-bike-error" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <div
        className={cn(
          'flex items-center rounded-lg border bg-bike-white transition-colors duration-150',
          'focus-within:border-bike-black focus-within:ring-2 focus-within:ring-bike-black/10',
          error ? 'border-bike-error focus-within:border-bike-error focus-within:ring-bike-error/15' : 'border-bike-border',
          props.disabled && 'bg-bike-bg opacity-70',
        )}
      >
        {leftSlot && (
          <div className="pl-3 text-bike-muted flex items-center shrink-0">{leftSlot}</div>
        )}
        <input
          ref={ref}
          id={inputId}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error || helperText ? feedbackId : undefined}
          className={cn(
            'h-11 w-full bg-transparent px-3.5 text-sm text-bike-text placeholder:text-bike-muted/75 focus:outline-none',
            leftSlot ? 'pl-2' : '',
            rightSlot ? 'pr-2' : '',
            className,
          )}
          {...props}
        />
        {rightSlot && (
          <div className="pr-3 text-bike-muted flex items-center shrink-0">{rightSlot}</div>
        )}
      </div>
      {error ? (
        <p id={feedbackId} role="alert" className="text-xs font-medium text-bike-error">
          {error}
        </p>
      ) : helperText ? (
        <p id={feedbackId} className="text-xs text-bike-muted">
          {helperText}
        </p>
      ) : null}
    </div>
  )
})
