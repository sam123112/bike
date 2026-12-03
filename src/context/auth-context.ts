import { createContext } from 'react'
import type { Profile, UserRole } from '@/types'

export interface AuthContextValue {
  profile: Profile | null
  role: UserRole | null
  isAuthenticated: boolean
  isLoading: boolean
  isSupabaseConfigured: boolean
  signOut: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)
