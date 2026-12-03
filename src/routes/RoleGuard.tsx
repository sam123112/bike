import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import { Button, Card, CardContent, Spinner } from '@/components/common'
import { useAuth } from '@/hooks'
import type { UserRole } from '@/types'

interface RoleGuardProps {
  allowedRoles: UserRole[]
  children: ReactNode
}

/**
 * Role-aware route guard.
 * Enforces real authentication & role checks as soon as Supabase Auth is configured.
 * Before Stage 5 backend setup, displays a quiet, honest status bar so layouts can be inspected
 * without pretending live authentication is active.
 */
export function RoleGuard({ allowedRoles, children }: RoleGuardProps) {
  const { isAuthenticated, isLoading, isSupabaseConfigured, role } = useAuth()

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center p-6">
        <Spinner label="Checking account permissions..." />
      </div>
    )
  }

  if (!isSupabaseConfigured) {
    return (
      <>
        <div className="border-b border-bike-border bg-bike-white px-4 py-2 text-center text-xs text-bike-muted">
          Auth not yet connected in <code>.env</code> — role enforcement for{' '}
          <strong className="font-semibold text-bike-text">{allowedRoles.join(', ')}</strong>{' '}
          activates automatically once Supabase is configured in Stage 5.
        </div>
        {children}
      </>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <Card>
          <CardContent className="pt-6 text-center space-y-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-bike-bg text-bike-black">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-bike-text">Sign in required</h1>
              <p className="mt-1 text-sm text-bike-muted">
                Please sign in with an authorized account to access this workspace.
              </p>
            </div>
            <Link to="/auth/login" className="block">
              <Button variant="primary" fullWidth>
                Go to Sign In
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!role || !allowedRoles.includes(role)) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <Card>
          <CardContent className="pt-6 text-center space-y-4">
            <h1 className="text-lg font-semibold text-bike-text">Access restricted</h1>
            <p className="text-sm text-bike-muted">
              Your account role does not have permission to view this area.
            </p>
            <Link to="/" className="block">
              <Button variant="outline" fullWidth>
                Return Home
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return <>{children}</>
}
