import { Link, NavLink, Outlet } from 'react-router-dom'
import { Bike, FileCheck2, Gauge, User, Wallet } from 'lucide-react'
import { Badge, BrandLogo } from '@/components/common'
import { cn } from '@/lib/cn'

const riderTabs = [
  { to: '/rider', label: 'Home', icon: Gauge, end: true },
  { to: '/rider/trips', label: 'Trips', icon: Bike },
  { to: '/rider/earnings', label: 'Earnings', icon: Wallet },
  { to: '/rider/verification', label: 'Docs', icon: FileCheck2 },
  { to: '/rider/profile', label: 'Profile', icon: User },
]

export function RiderLayout() {
  return (
    <div className="flex min-h-dvh flex-col bg-bike-bg text-bike-text">
      <header className="sticky top-0 z-30 bg-bike-black text-bike-white">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <div className="flex items-center gap-2.5">
            <Link to="/">
              <BrandLogo variant="light" size="sm" />
            </Link>
            <Badge variant="accent">Rider</Badge>
          </div>

          <nav aria-label="Rider desktop navigation" className="hidden md:flex items-center gap-1">
            {riderTabs.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-bike-green text-bike-black font-semibold'
                      : 'text-white/75 hover:bg-white/10 hover:text-white',
                  )
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <Badge variant="neutral" dot className="bg-white/10 text-white border-white/15">
            Offline
          </Badge>
        </div>

        {/* Road safety strip */}
        <div className="border-t border-white/10 bg-[#181818] px-4 py-1.5 text-center text-[11px] text-white/75">
          Safety first: Pull over safely before interacting with BIKE. Never use your phone while riding.
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-5 pb-24 md:pb-8">
        <Outlet />
      </main>

      <nav
        aria-label="Rider mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-bike-border bg-bike-white md:hidden"
      >
        <div className="grid grid-cols-5">
          {riderTabs.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center justify-center gap-1 py-2 text-[11px] font-medium transition-colors',
                  isActive ? 'text-bike-black' : 'text-bike-muted',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={cn(
                      'flex h-7 w-10 items-center justify-center rounded-full transition-colors',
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
