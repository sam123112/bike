# BIKE — Motorcycle Ride-Hailing Platform

**Your Ride. Your Time. Your Bike.**

BIKE is a motorcycle-only ride-hailing platform designed for Nigeria, connecting **Passengers**, **Verified Motorcycle Riders**, and **Platform Administrators** across three role-based interfaces.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, React Router DOM, Lucide React, React Hook Form, Zod, TanStack Query
- **Backend (Stage 5):** Supabase (PostgreSQL, Authentication, Private Storage, Realtime, Row Level Security)
- **Maps (Stage 6):** Google Maps Platform (Maps JS API, Places Autocomplete, Directions)
- **Payments (Stage 7):** Cash, Wallet architecture, and Paystack (Nigeria)

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Fill in credentials as you reach each integration stage:

| Variable | Service | Stage | Notes |
| :--- | :--- | :--- | :--- |
| `VITE_SUPABASE_URL` | Supabase | Stage 5 | Project URL from Supabase Settings → API |
| `VITE_SUPABASE_ANON_KEY` | Supabase | Stage 5 | Public anon key (protected by PostgreSQL RLS) |
| `VITE_GOOGLE_MAPS_API_KEY` | Google Maps | Stage 6 | Browser-restricted Maps JS / Places / Directions key |
| `VITE_PAYSTACK_PUBLIC_KEY` | Paystack | Stage 7 | Public key only |

> **Security rule:** Never place `SUPABASE_SERVICE_ROLE_KEY` or `PAYSTACK_SECRET_KEY` in `.env` or frontend code. Server secrets belong exclusively in Supabase Edge Function secrets.

### 3. Run the development server

```bash
npm run dev
```

### 4. Build and lint

```bash
npm run build
npm run lint
```

---

## Project Structure

```text
src/
  assets/               # Static brand assets
  components/
    common/             # Design system (Button, Input, Card, Badge, Modal, Alert, Spinner, EmptyState, BrandLogo)
    forms/              # PhoneInput (+234), PasswordInput
    maps/               # MapPlaceholder (upgrades to Google Maps in Stage 6)
    navigation/         # Shared navigation helpers
    booking/            # Passenger booking components (Stage 2)
  context/              # AuthContext
  hooks/                # Custom hooks (useAuth)
  layouts/              # PublicLayout, PassengerLayout, RiderLayout, AdminLayout
  lib/                  # env.ts, supabase.ts, queryClient.ts, cn.ts
  pages/                # Home, DesignSystem, Auth, Passenger, Rider, Admin pages
  routes/               # AppRouter, RoleGuard
  services/             # Integration status & backend service wrappers
  styles/               # Tailwind CSS v4 theme tokens & base styles
  types/                # Shared TypeScript domain interfaces
  utils/                # NGN currency formatting, +234 phone normalization, ride state machine, fare calculator
```

---

## Development Roadmap Progress

- [x] **Stage 1: Foundation** — Project scaffold, Tailwind CSS v4 + BIKE design tokens, reusable UI components, role-aware layouts & routing, domain types, utilities, and honest integration placeholders.
- [ ] **Stage 2: Passenger Experience** — Full landing page, auth forms, passenger home & booking flow, fare estimate card, ride history, ratings, and profile.
- [ ] **Stage 3: Rider Experience** — Rider onboarding, document upload UI, verification states, dashboard, online/offline toggle, incoming request flow, active trip controls, and earnings.
- [ ] **Stage 4: Admin Dashboard** — KPI overview, passenger management, rider verification queue, ride monitoring, and live fare configuration.
- [ ] **Stage 5: Backend (Supabase)** — 14-table SQL schema, Row Level Security, private storage buckets, atomic ride-accept RPC, live auth, and Realtime.
- [ ] **Stage 6: Maps & Ride Matching** — Google Maps JS API, Places autocomplete, route calculations, proximity matching, and live GPS tracking.
- [ ] **Stage 7: Payments & Notifications** — Cash flow, wallet ledger, Paystack server-verified payments, and in-app notifications.
- [ ] **Stage 8: Testing & Optimization** — End-to-end verification, security review, responsive polish, and performance optimization.
