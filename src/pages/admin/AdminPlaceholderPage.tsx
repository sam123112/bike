import { Shield } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/common'

interface AdminPlaceholderPageProps {
  section: string
  description: string
}

export function AdminPlaceholderPage({ section, description }: AdminPlaceholderPageProps) {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-bike-text">{section}</h1>
        <p className="text-sm text-bike-muted">{description}</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-bike-black" />
            <CardTitle>Operations Console Ready</CardTitle>
          </div>
          <CardDescription>
            Platform KPI overview, passenger management, rider document verification queue, ride
            monitoring, and configurable NGN fare settings arrive in Stage 4.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-bike-muted">
            All administrative actions will be protected by server-side Supabase Row Level Security
            and authorized role checks in Stage 5.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
