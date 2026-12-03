export const env = {
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL?.trim() ?? '',
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ?? '',
  googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY?.trim() ?? '',
  paystackPublicKey: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY?.trim() ?? '',
} as const

export const integrationStatus = {
  supabase: Boolean(env.supabaseUrl && env.supabaseAnonKey),
  googleMaps: Boolean(env.googleMapsApiKey),
  paystack: Boolean(env.paystackPublicKey),
} as const
