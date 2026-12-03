import { cn } from '@/lib/cn'

interface BrandLogoProps {
  variant?: 'dark' | 'light'
  size?: 'sm' | 'md' | 'lg'
  showTagline?: boolean
  className?: string
}

const iconSizes = {
  sm: 'h-7 w-7',
  md: 'h-9 w-9',
  lg: 'h-11 w-11',
}

const textSizes = {
  sm: 'text-base',
  md: 'text-xl',
  lg: 'text-2xl',
}

/**
 * BIKE motorcycle-only brand mark and wordmark.
 */
export function BrandLogo({
  variant = 'dark',
  size = 'md',
  showTagline = false,
  className,
}: BrandLogoProps) {
  const isLight = variant === 'light'

  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <span
        className={cn(
          'inline-flex items-center justify-center rounded-lg shrink-0',
          iconSizes[size],
          isLight ? 'bg-bike-green text-bike-black' : 'bg-bike-black text-bike-white',
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 32 32" fill="none" className="h-[68%] w-[68%]">
          <circle
            cx="8.5"
            cy="22"
            r="4.25"
            stroke={isLight ? '#101010' : '#B7F34A'}
            strokeWidth="2.4"
          />
          <circle
            cx="23.5"
            cy="22"
            r="4.25"
            stroke={isLight ? '#101010' : '#B7F34A'}
            strokeWidth="2.4"
          />
          <path
            d="M8.5 22L13 13.5H19.5L23.5 22M13 13.5L10.8 9.5H14.5M18 10.5H22.5L20.5 13.5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            'font-extrabold tracking-tight',
            textSizes[size],
            isLight ? 'text-bike-white' : 'text-bike-black',
          )}
        >
          BIKE
        </span>
        {showTagline && (
          <span
            className={cn(
              'mt-0.5 text-[11px] font-medium',
              isLight ? 'text-white/70' : 'text-bike-muted',
            )}
          >
            Your Ride. Your Time. Your Bike.
          </span>
        )}
      </div>
    </div>
  )
}
