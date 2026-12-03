import type { RideStatus } from '@/types'

export const ALLOWED_RIDE_TRANSITIONS: Record<RideStatus, readonly RideStatus[]> = {
  REQUESTED: ['SEARCHING', 'CANCELLED'],
  SEARCHING: ['ACCEPTED', 'CANCELLED', 'EXPIRED'],
  ACCEPTED: ['RIDER_ARRIVING', 'CANCELLED'],
  RIDER_ARRIVING: ['RIDER_ARRIVED', 'CANCELLED'],
  RIDER_ARRIVED: ['IN_PROGRESS', 'CANCELLED'],
  IN_PROGRESS: ['COMPLETED'],
  COMPLETED: [],
  CANCELLED: [],
  EXPIRED: [],
}

export function canTransitionRideStatus(from: RideStatus, to: RideStatus): boolean {
  return ALLOWED_RIDE_TRANSITIONS[from].includes(to)
}

export const RIDE_STATUS_LABELS: Record<RideStatus, string> = {
  REQUESTED: 'Booking Requested',
  SEARCHING: 'Finding a Nearby Rider',
  ACCEPTED: 'Rider Assigned',
  RIDER_ARRIVING: 'Rider on the Way',
  RIDER_ARRIVED: 'Rider Arrived at Pickup',
  IN_PROGRESS: 'Trip in Progress',
  COMPLETED: 'Trip Completed',
  CANCELLED: 'Cancelled',
  EXPIRED: 'No Rider Available',
}
