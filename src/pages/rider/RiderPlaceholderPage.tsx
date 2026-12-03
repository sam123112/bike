import { Bike, ShieldCheck } from 'lucide-react'
import { Alert, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/common'

interface RiderPlaceholderPageProps {
  section: string
  description: string
}

export function RiderPlaceholderPage({ section, description }: RiderPlaceholderPageProps) {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-bike-text">{section}</h1>
        <p className="text-sm text-bike-muted">{description}</p>
      </div>

      <Alert variant="info" title="Verification Gate Policy">
        Only verified motorcycle riders with approved licences, operating documents, and insurance
        are permitted to toggle online and accept passenger requests.
      </Alert>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 text-bike-black">
            <Bike className="h-4 w-4" />
            <CardTitle>Rider Workspace Ready</CardTitle>
          </div>
          <CardDescription>
            Rider onboarding, document upload, online/offline toggle, incoming ride requests, active
            trip management, and earnings screens arrive in Stage 3.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex items-center gap-2 text-sm text-bike-muted">
          <ShieldCheck className="h-4 w-4 text-bike-success shrink-0" />
          <span>Motorcycle-only compliance workflow ready for Supabase Storage in Stage 5.</span>
        </CardContent>
      </Card>
    </div>
  )
}
