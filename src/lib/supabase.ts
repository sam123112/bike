import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { env, integrationStatus } from './env'

/**
 * Supabase browser client.
 * Returns null when VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY are not yet configured,
 * so the app can fail gracefully and show clear setup guidance instead of crashing.
 */
export const supabase: SupabaseClient | null = integrationStatus.supabase
  ? createClient(env.supabaseUrl, env.supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null
