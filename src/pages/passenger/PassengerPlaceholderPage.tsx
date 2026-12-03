import { Bike } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/common'
import { MapPlaceholder } from '@/components/maps'

interface PassengerPlaceholderPageProps {
  section: string
  description: string
  showMap?: boolean
}

export function PassengerPlaceholderPage({
  section,
  description,
  showMap = false,
}: PassengerPlaceholderPageProps) {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-bike-text">{section}</h1>
        <p className="text-sm text-bike-muted">{description}</p>
      </div>

      {showMap && (
        <MapPlaceholder
          title="Passenger Booking Map Area"
          subtitle="Pickup selection, destination search, and live motorcycle tracking connect here."
          className="min-h-[320px]"
        />
      )}

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 text-bike-black">
            <Bike className="h-4 w-4" />
            <CardTitle>Passenger Workspace Ready</CardTitle>
          </div>
          <CardDescription>
            Full booking flow, fare estimation, ride history, saved locations, ratings, and profile
            screens arrive in Stage 2.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-bike-muted">
            Responsive mobile bottom navigation and desktop top navigation are active across all
            passenger views.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
