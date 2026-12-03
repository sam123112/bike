import { useState } from 'react'
import { Bike, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react'
import {
  Alert,
  Badge,
  BrandLogo,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  EmptyState,
  Input,
  Modal,
  Spinner,
} from '@/components/common'
import { PasswordInput, PhoneInput } from '@/components/forms'
import { MapPlaceholder } from '@/components/maps'
import { getServiceIntegrations } from '@/services/config'
import {
  DEFAULT_ILLUSTRATIVE_FARE_SETTINGS,
  calculateEstimatedFare,
  formatNaira,
} from '@/utils'

const swatches = [
  { name: 'Primary Black', hex: '#101010', className: 'bg-bike-black text-white' },
  { name: 'Electric Green', hex: '#B7F34A', className: 'bg-bike-green text-bike-black' },
  { name: 'White Surface', hex: '#FFFFFF', className: 'bg-bike-white text-bike-text border border-bike-border' },
  { name: 'Light Background', hex: '#F5F6F4', className: 'bg-bike-bg text-bike-text border border-bike-border' },
  { name: 'Success', hex: '#22C55E', className: 'bg-bike-success text-white' },
  { name: 'Error', hex: '#EF4444', className: 'bg-bike-error text-white' },
]

export function DesignSystemPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [sampleLoading, setSampleLoading] = useState(false)

  const sampleEstimate = calculateEstimatedFare(5.4, 14, DEFAULT_ILLUSTRATIVE_FARE_SETTINGS)
  const integrations = getServiceIntegrations()

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-bike-border pb-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-bike-text">
            BIKE Design System
          </h1>
          <p className="mt-1 text-sm text-bike-muted">
            Reusable UI components, color tokens, form controls, and states shared across the
            Passenger, Rider, and Admin interfaces.
          </p>
        </div>
        <BrandLogo size="md" showTagline />
      </div>

      {/* Color tokens */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-bike-text">Color Palette</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {swatches.map((swatch) => (
            <div key={swatch.name} className="overflow-hidden rounded-xl border border-bike-border bg-bike-white">
              <div className={`h-16 w-full ${swatch.className}`} />
              <div className="p-2.5">
                <p className="text-xs font-semibold text-bike-text">{swatch.name}</p>
                <p className="text-[11px] font-mono text-bike-muted">{swatch.hex}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Buttons & Badges */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Buttons</CardTitle>
            <CardDescription>Consistent touch-friendly targets with built-in loading states.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2.5">
              <Button variant="primary">Primary</Button>
              <Button variant="accent">Electric Accent</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Cancel Ride</Button>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-bike-border">
              <Button
                variant="primary"
                size="sm"
                isLoading={sampleLoading}
                loadingText="Searching..."
                onClick={() => {
                  setSampleLoading(true)
                  window.setTimeout(() => setSampleLoading(false), 1200)
                }}
              >
                Test Loading State
              </Button>
              <Button variant="outline" size="sm" onClick={() => setModalOpen(true)}>
                Open Modal Dialog
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Badges &amp; Status Indicators</CardTitle>
            <CardDescription>Used for rider verification, ride lifecycle, and payment statuses.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge variant="dark" dot>
                Searching Rider
              </Badge>
              <Badge variant="accent" dot>
                Rider Online
              </Badge>
              <Badge variant="success" dot>
                Verified Rider
              </Badge>
              <Badge variant="warning" dot>
                Pending Verification
              </Badge>
              <Badge variant="error" dot>
                Cancelled
              </Badge>
              <Badge variant="neutral">Cash Payment</Badge>
            </div>
            <div className="pt-2 border-t border-bike-border">
              <Spinner label="Checking nearby verified motorcycle riders..." />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Form Controls & Fare Engine Preview */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Form Inputs</CardTitle>
            <CardDescription>Accessible labels, Nigerian +234 phone input, and password toggle.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              label="Pickup Location"
              placeholder="e.g. Admiralty Way, Lekki Phase 1"
              leftSlot={<MapPin className="h-4 w-4" />}
            />
            <PhoneInput
              label="Nigerian Phone Number"
              helperText="Formatted automatically to +234 E.164 format"
            />
            <PasswordInput
              label="Password"
              placeholder="Enter your password"
              error="Example validation message for error states"
            />
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>Configurable Fare Engine Check</CardTitle>
              <Badge variant="warning">Illustrative Defaults</Badge>
            </div>
            <CardDescription>
              Calculated dynamically from a FareSettings configuration object (never hardcoded in UI).
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-bike-muted">Sample Route Distance / Duration</span>
              <span className="font-medium text-bike-text">
                {sampleEstimate.distanceKm} km &bull; ~{sampleEstimate.durationMinutes} mins
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-bike-muted">Base Fare + Service Fee</span>
              <span className="font-medium text-bike-text">
                {formatNaira(sampleEstimate.baseFareNgn + sampleEstimate.serviceFeeNgn)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-bike-muted">Distance &amp; Time Estimate</span>
              <span className="font-medium text-bike-text">
                {formatNaira(sampleEstimate.distanceChargeNgn + sampleEstimate.timeChargeNgn)}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-bike-border pt-3">
              <span className="font-semibold text-bike-text">Estimated Motorcycle Fare</span>
              <span className="text-xl font-extrabold text-bike-black">
                {formatNaira(sampleEstimate.estimatedTotalNgn)}
              </span>
            </div>
          </CardContent>
          <CardFooter className="text-xs text-bike-muted">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-bike-success" />
              Admin-editable once Supabase is connected in Stage 5.
            </span>
          </CardFooter>
        </Card>
      </div>

      {/* Alerts, Empty State, and Map Placeholder */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-3">
          <Alert variant="success" title="Rider Verification Approved">
            Approved motorcycle riders can go online and receive nearby booking requests.
          </Alert>
          <Alert variant="error" title="No Rider Accepted">
            No nearby verified riders accepted this request. You can retry without being charged.
          </Alert>
          <EmptyState
            icon={<Bike className="h-5 w-5" />}
            title="No completed rides yet"
            description="Your motorcycle trips and receipts will appear here once you complete your first journey."
            action={
              <Button variant="primary" size="sm">
                Book Your First Bike
              </Button>
            }
          />
        </div>

        <MapPlaceholder
          title="Google Maps Integration Container"
          subtitle="Reusable map surface shared by Passenger Booking, Live Tracking, and Rider Navigation."
        />
      </div>

      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold text-bike-text">External Service Status</h2>
          <p className="text-sm text-bike-muted">
            Live environment variable checks for Supabase, Google Maps, and Paystack.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {integrations.map((item) => (
            <Card key={item.id}>
              <CardHeader>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <Badge variant={item.configured ? 'success' : 'warning'} dot>
                    {item.configured ? 'Configured' : 'Not Configured'}
                  </Badge>
                  <span className="text-xs font-medium text-bike-muted">{item.stage}</span>
                </div>
                <CardTitle className="text-sm">{item.name}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-1.5">
                  {item.envVars.map((envVar) => (
                    <code
                      key={envVar}
                      className="rounded bg-bike-bg px-2 py-0.5 text-[11px] font-medium text-bike-text"
                    >
                      {envVar}
                    </code>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Confirm Motorcycle Booking"
        description="Example accessible modal dialog with Escape key and backdrop dismissal."
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setModalOpen(false)}>
              Close
            </Button>
            <Button
              variant="accent"
              size="sm"
              leftIcon={<CheckCircle2 className="h-4 w-4" />}
              onClick={() => setModalOpen(false)}
            >
              Looks Good
            </Button>
          </>
        }
      >
        <p className="text-sm text-bike-muted">
          Modals adapt cleanly into a bottom-anchored sheet on small mobile screens and a centered
          dialog on tablets and desktop computers.
        </p>
      </Modal>
    </div>
  )
}
