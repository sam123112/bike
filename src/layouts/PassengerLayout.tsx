import { Link, NavLink, Outlet } from 'react-router-dom'
import { Bookmark, Clock, Compass, ShieldAlert, User } from 'lucide-react'
import { Badge, BrandLogo } from '@/components/common'
import { cn } from '@/lib/cn'

const passengerTabs = [
  { to: '/passenger', label: 'Book', icon: Compass, end: true },
  { to: '/passenger/rides', label: 'Rides', icon: Clock },
  { to: '/passenger/saved', label: 'Saved', icon: Bookmark },
  { to: '/passenger/profile', label: 'Profile', icon: User },
]

export function PassengerLayout() {
  return (
    <div className="flex min-h-dvh flex-col bg-bike-bg text-bike-text">
      <header className="sticky top-0 z-30 border-b border-bike-border bg-bike-white">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <div className="flex items-center gap-2.5">
            <Link to="/">
              <BrandLogo size="sm" />
            </Link>
            <Badge variant="neutral">Passenger</Badge>
          </div>

          <nav aria-label="Passenger desktop navigation" className="hidden md:flex items-center gap-1">
            {passengerTabs.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-bike-black text-bike-white'
                      : 'text-bike-muted hover:bg-bike-bg hover:text-bike-text',
                  )
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <Link
            to="/passenger/profile"
            className="inline-flex items-center gap-1.5 rounded-lg border border-bike-border px-2.5 py-1.5 text-xs font-medium text-bike-text hover:bg-bike-bg"
          >
            <ShieldAlert className="h-3.5 w-3.5 text-bike-error" aria-hidden="true" />
            <span>Safety</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-5 pb-24 md:pb-8">
        <Outlet />
      </main>

      {/* Mobile bottom navigation bar */}
      <nav
        aria-label="Passenger mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-bike-border bg-bike-white md:hidden"
      >
        <div className="grid grid-cols-4">
          {passengerTabs.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium transition-colors',
                  isActive ? 'text-bike-black' : 'text-bike-muted',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={cn(
                      'flex h-7 w-12 items-center justify-center rounded-full transition-colors',
                      isActive && 'bg-bike-green text-bike-black',
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}
