import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../providers/AuthProvider'
import type { Category } from '../types/database'

export function useCategories() {
  const { user } = useAuth()
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    if (!user) return
    setLoading(true)
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true })
    if (!error) setCategories((data ?? []) as Category[])
    setLoading(false)
  }, [user])

  useEffect(() => {
    refresh()
  }, [refresh])

  const create = async (
    payload: Pick<Category, 'name' | 'icon' | 'color' | 'budget_limit'>,
  ) => {
    if (!user) return
    const { data, error } = await supabase
      .from('categories')
      .insert({ ...payload, user_id: user.id })
      .select('*')
      .single()
    if (error) throw error
    setCategories((c) => [...c, data as Category])
    return data as Category
  }

  const update = async (id: string, patch: Partial<Category>) => {
    const { data, error } = await supabase
      .from('categories')
      .update(patch)
      .eq('id', id)
      .select('*')
      .single()
    if (error) throw error
    setCategories((c) => c.map((cat) => (cat.id === id ? (data as Category) : cat)))
    return data as Category
  }

  const remove = async (id: string) => {
    const { error } = await supabase.from('categories').delete().eq('id', id)
    if (error) throw error
    setCategories((c) => c.filter((cat) => cat.id !== id))
  }

  return { categories, loading, refresh, create, update, remove }
}
