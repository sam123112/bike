import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { integrationStatus } from '@/lib/env'
import { supabase } from '@/lib/supabase'
import type { Profile } from '@/types'
import { AuthContext, type AuthContextValue } from './auth-context'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(integrationStatus.supabase)

  useEffect(() => {
    if (!supabase) {
      return
    }

    let isMounted = true

    const syncSession = async () => {
      if (!supabase) return
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession()

        if (!isMounted) return

        if (!session?.user) {
          setProfile(null)
          return
        }

        // Full profile table query will be connected in Stage 5 once SQL migrations are applied.
        const { data } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .maybeSingle()

        if (!isMounted) return

        if (data) {
          setProfile({
            id: data.id,
            email: data.email,
            fullName: data.full_name,
            phoneNumber: data.phone_number,
            avatarUrl: data.avatar_url,
            role: data.role,
            accountStatus: data.account_status,
            createdAt: data.created_at,
            updatedAt: data.updated_at,
          })
        } else {
          setProfile(null)
        }
      } catch {
        if (isMounted) setProfile(null)
      } finally {
        if (isMounted) setIsLoading(false)
      }
    }

    void syncSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      void syncSession()
    })

    return () => {
      isMounted = false
      subscription.unsubscribe()
    }
  }, [])

  const signOut = useCallback(async () => {
    if (supabase) {
      await supabase.auth.signOut()
    }
    setProfile(null)
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      profile,
      role: profile?.role ?? null,
      isAuthenticated: Boolean(profile),
      isLoading,
      isSupabaseConfigured: integrationStatus.supabase,
      signOut,
    }),
    [profile, isLoading, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
