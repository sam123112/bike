import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import {
  Banknote,
  Bike,
  LayoutDashboard,
  Menu,
  Route,
  Settings,
  Users,
  X,
} from 'lucide-react'
import { Badge, BrandLogo } from '@/components/common'
import { cn } from '@/lib/cn'

const adminNavItems = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/passengers', label: 'Passengers', icon: Users },
  { to: '/admin/riders', label: 'Riders & Verification', icon: Bike },
  { to: '/admin/rides', label: 'Rides', icon: Route },
  { to: '/admin/fares', label: 'Fare Management', icon: Banknote },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
]

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const sidebarContent = (
    <div className="flex h-full flex-col bg-bike-black text-bike-white">
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
        <Link to="/" onClick={() => setSidebarOpen(false)}>
          <BrandLogo variant="light" size="sm" />
        </Link>
        <Badge variant="accent">Admin</Badge>
      </div>

      <nav aria-label="Admin sidebar navigation" className="flex-1 space-y-1 px-3 py-4">
        {adminNavItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-bike-green text-bike-black font-semibold'
                  : 'text-white/75 hover:bg-white/10 hover:text-white',
              )
            }
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/10 px-5 py-4 text-xs text-white/60">
        BIKE Operations Console
      </div>
    </div>
  )

  return (
    <div className="flex min-h-dvh bg-bike-bg text-bike-text">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block lg:w-64 lg:shrink-0">{sidebarContent}</aside>

      {/* Mobile slide-over sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-bike-black/60"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-64 max-w-[80vw]">
            {sidebarContent}
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close admin menu"
              className="absolute top-4 -right-11 rounded-lg bg-bike-black p-2 text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-bike-border bg-bike-white px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="rounded-lg p-2 text-bike-text hover:bg-bike-bg lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-sm font-semibold text-bike-text">Operations Dashboard</p>
              <p className="text-xs text-bike-muted">Motorcycle network monitoring & controls</p>
            </div>
          </div>

          <Link
            to="/"
            className="text-xs font-medium text-bike-muted hover:text-bike-black transition-colors"
          >
            Back to Public Site
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          <div className="mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
