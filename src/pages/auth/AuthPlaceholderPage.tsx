import { Link } from 'react-router-dom'
import { ArrowLeft, Lock } from 'lucide-react'
import {
  Alert,
  BrandLogo,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/common'

interface AuthPlaceholderPageProps {
  mode: 'login' | 'register' | 'forgot-password'
}

const copy = {
  login: {
    title: 'Sign in to BIKE',
    description: 'Role-aware authentication for Passengers, Riders, and Administrators.',
  },
  register: {
    title: 'Create your BIKE account',
    description: 'Register as a Passenger or start your Motorcycle Rider onboarding.',
  },
  'forgot-password': {
    title: 'Reset your password',
    description: 'Secure email password recovery powered by Supabase Auth.',
  },
}

export function AuthPlaceholderPage({ mode }: AuthPlaceholderPageProps) {
  const item = copy[mode]

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className="mb-6 flex justify-center">
        <BrandLogo size="md" showTagline />
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <CardTitle>{item.title}</CardTitle>
            <Lock className="h-4 w-4 text-bike-muted" />
          </div>
          <CardDescription>{item.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert variant="info" title="Authentication Forms Next">
            Validated login, registration (+234 phone number), and password reset forms are built in{' '}
            <strong>Stage 2</strong> and wired to Supabase Auth in <strong>Stage 5</strong>.
          </Alert>
          <Link to="/" className="block">
            <Button variant="outline" fullWidth leftIcon={<ArrowLeft className="h-4 w-4" />}>
              Back to Home
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
