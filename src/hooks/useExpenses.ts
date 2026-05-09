import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../providers/AuthProvider'
import type { Expense, ExpenseWithCategory } from '../types/database'

export interface ExpenseFilters {
  startDate?: string  // YYYY-MM-DD
  endDate?: string
  categoryId?: string | null  // null = uncategorized
}

export function useExpenses(filters: ExpenseFilters = {}) {
  const { user } = useAuth()
  const [expenses, setExpenses] = useState<ExpenseWithCategory[]>([])
  const [loading, setLoading] = useState(true)

  const { startDate, endDate, categoryId } = filters

  const refresh = useCallback(async () => {
    if (!user) return
    setLoading(true)
    let q = supabase
      .from('expenses')
      .select('*, category:categories(id, name, icon, color)')
      .eq('user_id', user.id)
      .order('date', { ascending: false })
      .order('created_at', { ascending: false })

    if (startDate) q = q.gte('date', startDate)
    if (endDate) q = q.lte('date', endDate)
    if (categoryId !== undefined && categoryId !== '') {
      if (categoryId === null) q = q.is('category_id', null)
      else q = q.eq('category_id', categoryId)
    }

    const { data, error } = await q
    if (!error) setExpenses((data ?? []) as unknown as ExpenseWithCategory[])
    setLoading(false)
  }, [user, startDate, endDate, categoryId])

  useEffect(() => {
    refresh()
  }, [refresh])

  const create = async (payload: Omit<Expense, 'id' | 'user_id' | 'created_at'>) => {
    if (!user) return
    const { data, error } = await supabase
      .from('expenses')
      .insert({ ...payload, user_id: user.id })
      .select('*, category:categories(id, name, icon, color)')
      .single()
    if (error) throw error
    setExpenses((es) => [data as unknown as ExpenseWithCategory, ...es])
    return data as unknown as ExpenseWithCategory
  }

  const update = async (id: string, patch: Partial<Expense>) => {
    const { data, error } = await supabase
      .from('expenses')
      .update(patch)
      .eq('id', id)
      .select('*, category:categories(id, name, icon, color)')
      .single()
    if (error) throw error
    setExpenses((es) =>
      es.map((e) => (e.id === id ? (data as unknown as ExpenseWithCategory) : e)),
    )
    return data as unknown as ExpenseWithCategory
  }

  const remove = async (id: string) => {
    const { error } = await supabase.from('expenses').delete().eq('id', id)
    if (error) throw error
    setExpenses((es) => es.filter((e) => e.id !== id))
  }

  return { expenses, loading, refresh, create, update, remove }
}
