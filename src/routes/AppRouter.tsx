import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AdminLayout, PassengerLayout, PublicLayout, RiderLayout } from '@/layouts'
import { DesignSystemPage } from '@/pages/DesignSystemPage'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { AdminPlaceholderPage } from '@/pages/admin/AdminPlaceholderPage'
import { AuthPlaceholderPage } from '@/pages/auth/AuthPlaceholderPage'
import { PassengerPlaceholderPage } from '@/pages/passenger/PassengerPlaceholderPage'
import { RiderPlaceholderPage } from '@/pages/rider/RiderPlaceholderPage'
import { RoleGuard } from './RoleGuard'

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public & Auth routes */}
        <Route element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="design-system" element={<DesignSystemPage />} />
          <Route path="auth/login" element={<AuthPlaceholderPage mode="login" />} />
          <Route path="auth/register" element={<AuthPlaceholderPage mode="register" />} />
          <Route
            path="auth/forgot-password"
            element={<AuthPlaceholderPage mode="forgot-password" />}
          />
          <Route path="login" element={<Navigate to="/auth/login" replace />} />
          <Route path="register" element={<Navigate to="/auth/register" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Passenger Application routes */}
        <Route
          path="passenger"
          element={
            <RoleGuard allowedRoles={['passenger']}>
              <PassengerLayout />
            </RoleGuard>
          }
        >
          <Route
            index
            element={
              <PassengerPlaceholderPage
                section="Book a Motorcycle Ride"
                description="Select your pickup and destination to get an instant fare estimate."
                showMap
              />
            }
          />
          <Route
            path="rides"
            element={
              <PassengerPlaceholderPage
                section="Ride History"
                description="Review completed, cancelled, and active motorcycle trips."
              />
            }
          />
          <Route
            path="saved"
            element={
              <PassengerPlaceholderPage
                section="Saved Locations"
                description="Quickly access frequently visited pickup and drop-off addresses."
              />
            }
          />
          <Route
            path="profile"
            element={
              <PassengerPlaceholderPage
                section="Passenger Profile & Safety"
                description="Manage your account details, emergency contact, and support."
              />
            }
          />
        </Route>

        {/* Rider Application routes */}
        <Route
          path="rider"
          element={
            <RoleGuard allowedRoles={['rider']}>
              <RiderLayout />
            </RoleGuard>
          }
        >
          <Route
            index
            element={
              <RiderPlaceholderPage
                section="Rider Dashboard"
                description="Verification status, online availability toggle, and incoming ride requests."
              />
            }
          />
          <Route
            path="trips"
            element={
              <RiderPlaceholderPage
                section="Trip Management"
                description="Manage accepted rides from arrival through trip completion."
              />
            }
          />
          <Route
            path="earnings"
            element={
              <RiderPlaceholderPage
                section="Earnings & Payouts"
                description="Track daily, weekly, and monthly net earnings from verified trips."
              />
            }
          />
          <Route
            path="verification"
            element={
              <RiderPlaceholderPage
                section="Motorcycle & Document Verification"
                description="Upload your driver's licence, motorcycle registration, operating permit, and insurance."
              />
            }
          />
          <Route
            path="profile"
            element={
              <RiderPlaceholderPage
                section="Rider Profile"
                description="Personal details, motorcycle specs, ratings, and support."
              />
            }
          />
        </Route>

        {/* Admin Dashboard routes */}
        <Route
          path="admin"
          element={
            <RoleGuard allowedRoles={['admin']}>
              <AdminLayout />
            </RoleGuard>
          }
        >
          <Route
            index
            element={
              <AdminPlaceholderPage
                section="Platform Overview"
                description="Live KPI summary of passengers, verified riders, bookings, and platform revenue."
              />
            }
          />
          <Route
            path="passengers"
            element={
              <AdminPlaceholderPage
                section="Passenger Management"
                description="Search passengers, inspect trip history, and manage account status."
              />
            }
          />
          <Route
            path="riders"
            element={
              <AdminPlaceholderPage
                section="Rider Verification & Directory"
                description="Review uploaded motorcycle documents, approve or reject applications, and manage riders."
              />
            }
          />
          <Route
            path="rides"
            element={
              <AdminPlaceholderPage
                section="Ride Operations"
                description="Monitor active, completed, and cancelled motorcycle bookings."
              />
            }
          />
          <Route
            path="fares"
            element={
              <AdminPlaceholderPage
                section="Fare Configuration"
                description="Configure base fare, per-km rate, minimum fare, commission, and cancellation fees."
              />
            }
          />
          <Route
            path="settings"
            element={
              <AdminPlaceholderPage
                section="Platform Settings"
                description="Manage operational controls, notifications, and support configuration."
              />
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
