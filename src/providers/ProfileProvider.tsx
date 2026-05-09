import { createContext, useContext, useEffect, useState, type ReactNode, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { Profile, CurrencyCode } from '../types/database'
import { useAuth } from './AuthProvider'

interface ProfileCtx {
  profile: Profile | null
  loading: boolean
  refresh: () => Promise<void>
  updateCurrency: (c: CurrencyCode) => Promise<void>
  completeOnboarding: (c: CurrencyCode) => Promise<void>
}

const Ctx = createContext<ProfileCtx | null>(null)

export function ProfileProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(false)

  const load = useCallback(async () => {
    if (!user) {
      setProfile(null)
      return
    }
    setLoading(true)
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle()
    if (!error) setProfile(data as Profile | null)
    setLoading(false)
  }, [user])

  useEffect(() => {
    load()
  }, [load])

  const updateCurrency = async (c: CurrencyCode) => {
    if (!user) return
    const { error } = await supabase.from('profiles').update({ currency: c }).eq('id', user.id)
    if (!error) setProfile((p) => (p ? { ...p, currency: c } : p))
  }

  const completeOnboarding = async (c: CurrencyCode) => {
    if (!user) return
    const { error } = await supabase
      .from('profiles')
      .update({ currency: c, onboarded: true })
      .eq('id', user.id)
    if (!error) setProfile((p) => (p ? { ...p, currency: c, onboarded: true } : p))
  }

  return (
    <Ctx.Provider value={{ profile, loading, refresh: load, updateCurrency, completeOnboarding }}>
      {children}
    </Ctx.Provider>
  )
}

export function useProfile() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider')
  return ctx
}
