import type { FareEstimate, FareSettings } from '@/types'

/**
 * Illustrative default pricing configuration for development before live
 * admin fare_settings are fetched from Supabase in Stage 5.
 * Never hardcode pricing inside UI components — always pass a FareSettings object.
 */
export const DEFAULT_ILLUSTRATIVE_FARE_SETTINGS: FareSettings = {
  id: 'illustrative-default',
  baseFareNgn: 400,
  perKmRateNgn: 180,
  perMinuteRateNgn: 20,
  minimumFareNgn: 600,
  platformCommissionPercent: 15,
  cancellationFeeNgn: 200,
  serviceFeeNgn: 50,
  isActive: true,
  updatedAt: new Date(0).toISOString(),
}

export function calculateEstimatedFare(
  distanceKm: number,
  durationMinutes: number,
  settings: FareSettings,
): FareEstimate {
  const safeDistance = Math.max(0, distanceKm)
  const safeDuration = Math.max(0, durationMinutes)

  const distanceChargeNgn = Math.round(safeDistance * settings.perKmRateNgn)
  const timeChargeNgn = Math.round(safeDuration * settings.perMinuteRateNgn)
  const subtotal =
    settings.baseFareNgn + distanceChargeNgn + timeChargeNgn + settings.serviceFeeNgn

  const estimatedTotalNgn = Math.max(settings.minimumFareNgn, Math.round(subtotal / 50) * 50)

  return {
    distanceKm: Number(safeDistance.toFixed(1)),
    durationMinutes: Math.max(1, Math.round(safeDuration)),
    baseFareNgn: settings.baseFareNgn,
    distanceChargeNgn,
    timeChargeNgn,
    serviceFeeNgn: settings.serviceFeeNgn,
    estimatedTotalNgn,
    isEstimate: true,
  }
}
