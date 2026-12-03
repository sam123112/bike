import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/common'

export function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-semibold text-bike-muted">404</p>
      <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-bike-text">Page not found</h1>
      <p className="mt-2 text-sm text-bike-muted">
        The BIKE page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <Link to="/" className="mt-6">
        <Button variant="primary" leftIcon={<ArrowLeft className="h-4 w-4" />}>
          Back to Home
        </Button>
      </Link>
    </div>
  )
}
