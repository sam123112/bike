import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Globe, Menu, X } from 'lucide-react'
import { BrandLogo, Button } from '@/components/common'
import { cn } from '@/lib/cn'

const CURRENT_YEAR = new Date().getFullYear()

const drawerLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/passenger', label: 'Book a Bike (Passenger)' },
  { to: '/rider', label: 'Become a Rider' },
  { to: '/admin', label: 'Admin Console' },
  { to: '/design-system', label: 'Design System' },
]

export function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="flex min-h-dvh flex-col bg-bike-white text-bike-text">
      <header className="sticky top-0 z-40 border-b border-bike-border/70 bg-bike-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/" className="shrink-0" onClick={() => setMenuOpen(false)}>
            <BrandLogo size="sm" />
          </Link>

          <div className="flex items-center gap-2 sm:gap-5">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-bike-text">
              <Globe className="h-4 w-4 text-bike-muted" aria-hidden="true" />
              <span>NG</span>
              <span className="text-bike-muted">EN</span>
            </span>

            <nav aria-label="Quick links" className="hidden md:flex items-center gap-5">
              <NavLink
                to="/passenger"
                className={({ isActive }) =>
                  cn(
                    'text-sm font-medium transition-colors',
                    isActive ? 'text-bike-black' : 'text-bike-text/80 hover:text-bike-black',
                  )
                }
              >
                Ride
              </NavLink>
              <NavLink
                to="/rider"
                className={({ isActive }) =>
                  cn(
                    'text-sm font-medium transition-colors',
                    isActive ? 'text-bike-black' : 'text-bike-text/80 hover:text-bike-black',
                  )
                }
              >
                Earn
              </NavLink>
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  cn(
                    'text-sm font-medium transition-colors',
                    isActive ? 'text-bike-black' : 'text-bike-text/80 hover:text-bike-black',
                  )
                }
              >
                Admin
              </NavLink>
            </nav>

            <Link to="/auth/register" className="hidden sm:inline-flex">
              <Button variant="primary" size="sm" className="rounded-full px-5">
                Register
              </Button>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-bike-black hover:bg-bike-bg transition-colors"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-bike-border bg-bike-white">
            <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
              <div className="grid gap-1 sm:grid-cols-2 md:grid-cols-3">
                {drawerLinks.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-bike-bg text-bike-black'
                          : 'text-bike-text/80 hover:bg-bike-bg/70 hover:text-bike-black',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2.5 border-t border-bike-border pt-4">
                <Link to="/auth/login" onClick={() => setMenuOpen(false)}>
                  <Button variant="outline" size="sm">
                    Sign in
                  </Button>
                </Link>
                <Link to="/auth/register" onClick={() => setMenuOpen(false)}>
                  <Button variant="accent" size="sm">
                    Create account
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-bike-black text-bike-white">
        <div className="mx-auto max-w-6xl px-4 pt-14 pb-10 sm:px-6">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2 space-y-4">
              <BrandLogo variant="light" size="md" showTagline />
              <p className="max-w-xs text-sm leading-relaxed text-white/65">
                Reliable, verified motorcycle transportation built for faster everyday journeys
                across Nigeria.
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold text-white">Ride</p>
              <ul className="space-y-2.5 text-sm text-white/65">
                <li>
                  <Link to="/passenger" className="hover:text-white transition-colors">
                    Book a Bike
                  </Link>
                </li>
                <li>
                  <Link to="/passenger/rides" className="hover:text-white transition-colors">
                    Ride History
                  </Link>
                </li>
                <li>
                  <Link to="/passenger/saved" className="hover:text-white transition-colors">
                    Saved Locations
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold text-white">Earn</p>
              <ul className="space-y-2.5 text-sm text-white/65">
                <li>
                  <Link to="/rider" className="hover:text-white transition-colors">
                    Become a Rider
                  </Link>
                </li>
                <li>
                  <Link to="/rider/verification" className="hover:text-white transition-colors">
                    Rider Verification
                  </Link>
                </li>
                <li>
                  <Link to="/rider/earnings" className="hover:text-white transition-colors">
                    Earnings
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold text-white">Platform</p>
              <ul className="space-y-2.5 text-sm text-white/65">
                <li>
                  <Link to="/admin" className="hover:text-white transition-colors">
                    Operations Console
                  </Link>
                </li>
                <li>
                  <Link to="/design-system" className="hover:text-white transition-colors">
                    Design System
                  </Link>
                </li>
                <li>
                  <Link to="/auth/login" className="hover:text-white transition-colors">
                    Sign in
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4 text-xs text-white/60">
              <span className="inline-flex items-center gap-1.5 text-white/80">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                Nigeria &middot; EN
              </span>
              <span>&copy; {CURRENT_YEAR} BIKE. Exclusively motorcycles.</span>
            </div>

            <div className="flex items-center gap-2.5">
              <Link to="/passenger">
                <Button variant="accent" size="sm">
                  Book a Bike
                </Button>
              </Link>
              <Link to="/rider">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-white/20 bg-white/5 text-white hover:bg-white/10"
                >
                  Become a Rider
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
