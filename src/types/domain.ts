export type UserRole = 'passenger' | 'rider' | 'admin'

export type AccountStatus = 'active' | 'suspended'

export type VerificationStatus = 'pending' | 'approved' | 'rejected'

export const RIDE_STATUSES = [
  'REQUESTED',
  'SEARCHING',
  'ACCEPTED',
  'RIDER_ARRIVING',
  'RIDER_ARRIVED',
  'IN_PROGRESS',
  'COMPLETED',
  'CANCELLED',
  'EXPIRED',
] as const

export type RideStatus = (typeof RIDE_STATUSES)[number]

export type PaymentMethod = 'cash' | 'wallet' | 'online'

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded'

export interface Coordinates {
  lat: number
  lng: number
}

export interface LocationPoint extends Coordinates {
  address: string
  placeId?: string
}

export interface Profile {
  id: string
  email: string
  fullName: string
  phoneNumber: string
  avatarUrl: string | null
  role: UserRole
  accountStatus: AccountStatus
  createdAt: string
  updatedAt: string
}

export interface PassengerProfile {
  id: string
  profileId: string
  emergencyContactName: string | null
  emergencyContactPhone: string | null
  defaultPaymentMethod: PaymentMethod
  createdAt: string
  updatedAt: string
}

export interface RiderProfile {
  id: string
  profileId: string
  residentialAddress: string
  licenceNumber: string
  verificationStatus: VerificationStatus
  verificationNotes: string | null
  isOnline: boolean
  averageRating: number
  totalCompletedRides: number
  currentLat: number | null
  currentLng: number | null
  lastLocationUpdatedAt: string | null
  createdAt: string
  updatedAt: string
}

export interface Motorcycle {
  id: string
  riderProfileId: string
  brand: string
  model: string
  registrationNumber: string
  color: string | null
  year: number | null
  isVerified: boolean
  createdAt: string
  updatedAt: string
}

export type RiderDocumentType =
  | 'drivers_licence'
  | 'operating_permit'
  | 'insurance'
  | 'vehicle_registration'
  | 'profile_photo'

export interface RiderDocument {
  id: string
  riderProfileId: string
  documentType: RiderDocumentType
  storagePath: string
  status: VerificationStatus
  reviewedBy: string | null
  reviewedAt: string | null
  rejectionReason: string | null
  createdAt: string
}

export interface FareSettings {
  id: string
  baseFareNgn: number
  perKmRateNgn: number
  perMinuteRateNgn: number
  minimumFareNgn: number
  platformCommissionPercent: number
  cancellationFeeNgn: number
  serviceFeeNgn: number
  isActive: boolean
  updatedAt: string
}

export interface FareEstimate {
  distanceKm: number
  durationMinutes: number
  baseFareNgn: number
  distanceChargeNgn: number
  timeChargeNgn: number
  serviceFeeNgn: number
  estimatedTotalNgn: number
  isEstimate: true
}

export interface Ride {
  id: string
  bookingReference: string
  passengerId: string
  riderId: string | null
  motorcycleId: string | null
  pickup: LocationPoint
  destination: LocationPoint
  estimatedDistanceKm: number
  estimatedDurationMinutes: number
  estimatedFareNgn: number
  finalFareNgn: number | null
  platformCommissionNgn: number | null
  paymentMethod: PaymentMethod
  paymentStatus: PaymentStatus
  status: RideStatus
  cancellationReason: string | null
  cancelledBy: UserRole | null
  requestedAt: string
  acceptedAt: string | null
  arrivedAt: string | null
  startedAt: string | null
  completedAt: string | null
  cancelledAt: string | null
}

export interface RideLocation {
  id: string
  rideId: string
  riderId: string
  lat: number
  lng: number
  heading: number | null
  speedKmh: number | null
  recordedAt: string
}

export interface SavedLocation {
  id: string
  passengerId: string
  label: string
  address: string
  lat: number
  lng: number
  createdAt: string
}

export interface Rating {
  id: string
  rideId: string
  passengerId: string
  riderId: string
  score: 1 | 2 | 3 | 4 | 5
  comment: string | null
  createdAt: string
}

export interface NotificationItem {
  id: string
  userId: string
  title: string
  body: string
  type: 'ride' | 'verification' | 'payment' | 'system'
  isRead: boolean
  createdAt: string
}
