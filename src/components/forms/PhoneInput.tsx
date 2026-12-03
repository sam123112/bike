import { forwardRef } from 'react'
import { Input, type InputProps } from '@/components/common'

export type PhoneInputProps = Omit<InputProps, 'type' | 'leftSlot'>

export const PhoneInput = forwardRef<HTMLInputElement, PhoneInputProps>(function PhoneInput(
  { placeholder = '803 123 4567', ...props },
  ref,
) {
  return (
    <Input
      ref={ref}
      type="tel"
      inputMode="tel"
      autoComplete="tel-national"
      placeholder={placeholder}
      leftSlot={
        <span className="border-r border-bike-border pr-2.5 text-sm font-semibold text-bike-text select-none">
          +234
        </span>
      }
      {...props}
    />
  )
})
