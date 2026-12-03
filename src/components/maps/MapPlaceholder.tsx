import { MapPin, Navigation } from 'lucide-react'
import { Badge } from '@/components/common'
import { integrationStatus } from '@/lib/env'
import { cn } from '@/lib/cn'

interface MapPlaceholderProps {
  title?: string
  subtitle?: string
  className?: string
}

/**
 * Honest Google Maps container placeholder.
 * Will be upgraded to live Google Maps JavaScript API in Stage 6 once
 * VITE_GOOGLE_MAPS_API_KEY is configured.
 */
export function MapPlaceholder({
  title = 'Motorcycle Ride Map',
  subtitle,
  className,
}: MapPlaceholderProps) {
  const isConfigured = integrationStatus.googleMaps

  return (
    <div
      className={cn(
        'relative flex min-h-[260px] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-bike-border bg-[#ecefe9] p-6 text-center',
        className,
      )}
    >
      {/* Subtle architectural map grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, #d7dbd2 1px, transparent 1px), linear-gradient(to bottom, #d7dbd2 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative z-10 flex max-w-md flex-col items-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-bike-black text-bike-green shadow-sm">
          {isConfigured ? <Navigation className="h-5 w-5" /> : <MapPin className="h-5 w-5" />}
        </div>

        <Badge variant={isConfigured ? 'success' : 'warning'} dot className="mb-2.5">
          {isConfigured
            ? 'Google Maps API Key Detected (Live Map Connects in Stage 6)'
            : 'Google Maps Not Yet Configured'}
        </Badge>

        <h3 className="text-base font-semibold text-bike-text">{title}</h3>
        <p className="mt-1 text-sm text-bike-muted">
          {subtitle ??
            'Add VITE_GOOGLE_MAPS_API_KEY to your .env file to enable live maps, address autocomplete, and motorcycle route tracking in Stage 6.'}
        </p>
      </div>
    </div>
  )
}
