import { integrationStatus } from '@/lib/env'

export interface ServiceIntegrationInfo {
  id: 'supabase' | 'googleMaps' | 'paystack'
  name: string
  stage: string
  configured: boolean
  envVars: string[]
  description: string
}

export function getServiceIntegrations(): ServiceIntegrationInfo[] {
  return [
    {
      id: 'supabase',
      name: 'Supabase (Auth, Database, Storage & Realtime)',
      stage: 'Stage 5',
      configured: integrationStatus.supabase,
      envVars: ['VITE_SUPABASE_URL', 'VITE_SUPABASE_ANON_KEY'],
      description:
        'Powers role-based accounts, PostgreSQL ride records, private rider document storage, and live ride tracking.',
    },
    {
      id: 'googleMaps',
      name: 'Google Maps Platform',
      stage: 'Stage 6',
      configured: integrationStatus.googleMaps,
      envVars: ['VITE_GOOGLE_MAPS_API_KEY'],
      description:
        'Powers pickup/destination autocomplete, route display, distance and ETA calculations, and motorcycle rider markers.',
    },
    {
      id: 'paystack',
      name: 'Paystack Payments (Nigeria)',
      stage: 'Stage 7',
      configured: integrationStatus.paystack,
      envVars: ['VITE_PAYSTACK_PUBLIC_KEY'],
      description:
        'Powers verified online payments alongside cash and wallet flows. Secret keys stay strictly on the server.',
    },
  ]
}
