import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import bookingPhoneBikeImg from '@/assets/images/booking-phone-bike.jpg'
import heroBikeLagosImg from '@/assets/images/hero-bike-lagos.jpg'
import passengerCommuteImg from '@/assets/images/passenger-commute-nigeria.jpg'
import riderEarnImg from '@/assets/images/rider-earn-nigeria.jpg'
import safetyMotorcycleDarkImg from '@/assets/images/safety-motorcycle-dark.jpg'
import { Button } from '@/components/common'
import { cn } from '@/lib/cn'

const experienceHighlights = [
  {
    title: 'Instant motorcycle pickup',
    description: 'Set your pickup and drop-off in seconds and connect with a nearby verified rider.',
    image: bookingPhoneBikeImg,
    alt: 'Nigerian passenger requesting a motorcycle ride on a smartphone as a rider arrives',
    to: '/passenger',
  },
  {
    title: 'Verified riders only',
    description: 'Every operator completes licence, motorcycle registration, and insurance review.',
    image: riderEarnImg,
    alt: 'Verified Nigerian motorcycle rider holding a matte-black helmet beside his motorcycle',
    to: '/rider/verification',
  },
  {
    title: 'Upfront NGN fares',
    description: 'Know your estimated fare before you confirm, with cash, wallet, or online payment.',
    image: passengerCommuteImg,
    alt: 'Passenger stepping off a motorcycle ride wearing a matte-black helmet in Lagos',
    to: '/passenger',
  },
]

type PlatformTabKey = 'passenger' | 'rider' | 'admin'

const platformTabs: Record<
  PlatformTabKey,
  {
    label: string
    heading: string
    body: string
    points: string[]
    ctaLabel: string
    to: string
    image: string
    alt: string
  }
> = {
  passenger: {
    label: 'Passenger',
    heading: 'Book a motorcycle in a few taps',
    body: 'Choose your pickup and destination, see distance and estimated NGN fare upfront, track your assigned rider in real time, and rate every trip.',
    points: [
      'Saved locations for home, work, and daily stops',
      'Live rider details including plate number and photo',
      'Built-in emergency assistance and trip sharing',
    ],
    ctaLabel: 'Open Passenger App',
    to: '/passenger',
    image: bookingPhoneBikeImg,
    alt: 'Passenger booking a motorcycle ride using BIKE on mobile',
  },
  rider: {
    label: 'Rider',
    heading: 'Go online and earn on your own terms',
    body: 'A clean, high-contrast workspace built for verified motorcycle operators. Accept nearby requests, follow clear trip stages, and track real earnings.',
    points: [
      'Simple online and offline availability control',
      'Step-by-step pickup, arrival, and trip completion',
      'Transparent daily, weekly, and monthly earnings records',
    ],
    ctaLabel: 'Open Rider App',
    to: '/rider',
    image: riderEarnImg,
    alt: 'Verified BIKE motorcycle rider beside his commuter motorcycle',
  },
  admin: {
    label: 'Admin',
    heading: 'Full operational oversight across every city',
    body: 'Verify rider documents before anyone goes online, monitor active bookings, manage user accounts, and update fare configurations centrally.',
    points: [
      'Document review queue for licences and insurance',
      'Configurable base fare, per-km rate, and commission',
      'Protected by server-side role authorization',
    ],
    ctaLabel: 'Open Operations Console',
    to: '/admin',
    image: safetyMotorcycleDarkImg,
    alt: 'Matte-black motorcycle and helmet in a dark studio spotlight',
  },
}

export function HomePage() {
  const [activeTab, setActiveTab] = useState<PlatformTabKey>('passenger')
  const currentTab = platformTabs[activeTab]

  return (
    <div className="bg-bike-white text-bike-text">
      {/* 1. Centered Editorial Hero — crisp white canvas + wide inset lifestyle photography */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-extrabold tracking-[-0.03em] text-bike-black sm:text-6xl leading-[1.06]">
            Your city. Your journey. Your BIKE.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-bike-muted sm:text-lg">
            Get where you&apos;re going with reliable motorcycle rides across Nigeria. Book a
            nearby verified rider and enjoy a simpler way to move.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/passenger">
              <Button variant="accent" size="lg" className="px-7 font-semibold">
                Book a Bike
              </Button>
            </Link>
            <Link to="/rider">
              <Button variant="secondary" size="lg" className="px-7 font-semibold text-bike-black">
                Become a Rider
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-10 sm:mt-14 overflow-hidden rounded-2xl bg-bike-bg">
          <img
            src={heroBikeLagosImg}
            alt="Passenger checking a smartphone beside a verified BIKE motorcycle rider on a sunlit Lagos street"
            className="aspect-[16/9] w-full object-cover object-center"
          />
        </div>
      </section>

      {/* 2. Three-up Portrait Photography Cards (flat, shadow-free, subtle top scrim) */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-bike-black sm:text-4xl">
            Built exclusively for motorcycle rides
          </h2>
          <p className="mt-3 text-base text-bike-muted">
            Fast two-wheeled mobility designed around speed, safety, and transparent pricing.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {experienceHighlights.map((item) => (
            <Link
              key={item.title}
              to={item.to}
              className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-bike-black"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/20 to-black/35"
              />
              <div className="absolute inset-x-0 top-0 p-6 text-white">
                <h3 className="text-xl font-bold tracking-tight">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/85">{item.description}</p>
              </div>
              <div className="absolute bottom-5 left-6 inline-flex items-center gap-1.5 text-sm font-semibold text-bike-green">
                <span>Explore</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Full-Bleed Charcoal Black Safety & Hardware Spotlight */}
      <section className="bg-bike-black text-bike-white">
        <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl leading-[1.08]">
              Safety built into every journey
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
              Riders cannot go online until their identity, driver&apos;s licence, motorcycle
              registration, and insurance pass verification. Every trip includes live status
              updates, clear fare estimates, and helmet-first standards.
            </p>
            <div className="mt-8">
              <Link to="/passenger">
                <Button variant="accent" size="lg" className="px-7 font-semibold">
                  Start riding
                </Button>
              </Link>
            </div>
          </div>

          <div className="mt-10 sm:mt-12 overflow-hidden rounded-t-2xl">
            <img
              src={safetyMotorcycleDarkImg}
              alt="Matte-black motorcycle and helmet with electric green accent stitching in a dark studio"
              className="mx-auto aspect-[16/9] w-full max-w-5xl object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* 4. Alternating 50/50 Editorial Split Rows (Earn & Move with BIKE) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 space-y-20 sm:space-y-24">
        <div className="max-w-xl">
          <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-bike-black sm:text-4xl">
            Move faster or earn with BIKE
          </h2>
          <p className="mt-3 text-base text-bike-muted">
            Whether you&apos;re commuting across town or operating a verified motorcycle, BIKE keeps
            every step clear and reliable.
          </p>
        </div>

        {/* Row 1: Photo Left / Copy Right */}
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="overflow-hidden rounded-2xl bg-bike-bg">
            <img
              src={riderEarnImg}
              alt="Nigerian motorcycle operator smiling beside his black commuter bike"
              className="aspect-[4/3] w-full object-cover object-center"
            />
          </div>
          <div className="space-y-4">
            <p className="text-sm font-semibold text-bike-muted">Motorcycle riders</p>
            <h3 className="text-2xl font-extrabold tracking-[-0.02em] text-bike-black sm:text-3xl">
              Earn on your own schedule
            </h3>
            <p className="text-base leading-relaxed text-bike-muted">
              Register your motorcycle, submit your licence and insurance documents for review, and
              go online whenever you&apos;re ready to accept nearby passenger requests.
            </p>
            <div className="pt-2">
              <Link to="/rider">
                <Button variant="accent" size="md" className="px-6 font-semibold">
                  Register as a rider
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Row 2: Copy Left / Photo Right */}
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="order-2 space-y-4 lg:order-1">
            <p className="text-sm font-semibold text-bike-muted">Everyday passengers</p>
            <h3 className="text-2xl font-extrabold tracking-[-0.02em] text-bike-black sm:text-3xl">
              Skip gridlock and arrive on time
            </h3>
            <p className="text-base leading-relaxed text-bike-muted">
              Enter your pickup and destination, review your estimated fare in Naira upfront, and
              ride with a verified operator you can identify before they arrive.
            </p>
            <div className="pt-2">
              <Link to="/passenger">
                <Button variant="primary" size="md" className="px-6 font-semibold">
                  Book a Bike
                </Button>
              </Link>
            </div>
          </div>
          <div className="order-1 overflow-hidden rounded-2xl bg-bike-bg lg:order-2">
            <img
              src={passengerCommuteImg}
              alt="Commuter arriving smoothly on a motorcycle ride on a tree-lined street in Lagos"
              className="aspect-[4/3] w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* 5. Full-Bleed Dark Tabbed Experience Section */}
      <section className="bg-bike-black text-bike-white border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl">
              One platform, built for every role
            </h2>
            <p className="mt-3 text-base text-white/70">
              Dedicated mobile-first workspaces for passengers and riders, plus a desktop operations
              console for administrators.
            </p>
          </div>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="overflow-hidden rounded-2xl bg-[#181818]">
              <img
                src={currentTab.image}
                alt={currentTab.alt}
                className="aspect-[4/3] w-full object-cover object-center"
              />
            </div>

            <div className="space-y-6">
              {/* Minimal underline tabs with Electric Green active indicator */}
              <div
                role="tablist"
                aria-label="BIKE platform interfaces"
                className="flex items-center gap-6 border-b border-white/15"
              >
                {(['passenger', 'rider', 'admin'] as const).map((tabKey) => {
                  const isActive = activeTab === tabKey
                  return (
                    <button
                      key={tabKey}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tabKey)}
                      className={cn(
                        'pb-3 text-sm font-semibold transition-colors border-b-2 -mb-px',
                        isActive
                          ? 'border-bike-green text-white'
                          : 'border-transparent text-white/55 hover:text-white/85',
                      )}
                    >
                      {platformTabs[tabKey].label}
                    </button>
                  )
                })}
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {currentTab.heading}
                </h3>
                <p className="text-base leading-relaxed text-white/70">{currentTab.body}</p>
                <ul className="space-y-2.5 pt-1 text-sm text-white/80">
                  {currentTab.points.map((point) => (
                    <li key={point} className="flex items-center gap-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-bike-green shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3">
                  <Link to={currentTab.to}>
                    <Button
                      variant="accent"
                      size="md"
                      rightIcon={<ArrowRight className="h-4 w-4" />}
                    >
                      {currentTab.ctaLabel}
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
