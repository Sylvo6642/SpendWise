import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { format, startOfMonth, endOfMonth, parseISO, isWithinInterval } from 'date-fns'
import { useCategories } from '../hooks/useCategories'
import { useExpenses } from '../hooks/useExpenses'
import { useProfile } from '../providers/ProfileProvider'
import { formatMoney } from '../lib/currency'
import { CategoryFormModal } from '../components/CategoryFormModal'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { CategoriesEmptyIllustration } from '../components/illustrations'
import { useToast } from '../providers/ToastProvider'
import { Skeleton } from '../components/Skeleton'
import type { Category } from '../types/database'

export function Categories() {
  const { categories, loading, remove } = useCategories()
  const today = new Date()
  const { expenses } = useExpenses({
    startDate: format(startOfMonth(today), 'yyyy-MM-dd'),
    endDate: format(endOfMonth(today), 'yyyy-MM-dd'),
  })
  const { profile } = useProfile()
  const currency = profile?.currency ?? 'INR'
  const toast = useToast()

  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Category | null>(null)
  const [confirmDelete, setConfirmDelete] = useState<Category | null>(null)

  const spentByCategory = useMemo(() => {
    const map = new Map<string, number>()
    for (const e of expenses) {
      if (!e.category_id) continue
      if (!isWithinInterval(parseISO(e.date), { start: startOfMonth(today), end: endOfMonth(today) })) continue
      map.set(e.category_id, (map.get(e.category_id) ?? 0) + Number(e.amount))
    }
    return map
  }, [expenses, today])

  const onDelete = async (c: Category) => {
    try {
      await remove(c.id)
      toast.push(`${c.name} removed.`, 'success')
    } catch (err) {
      toast.push(err instanceof Error ? err.message : 'Could not delete', 'error')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-walnut-500 dark:text-walnut-300">Organise your spending</p>
          <h1 className="font-display text-3xl sm:text-4xl text-walnut-900 dark:text-cream-50 mt-1">
            Your <span className="italic font-light">categories</span>
          </h1>
        </div>
        <button onClick={() => { setEditing(null); setFormOpen(true) }}
                className="btn-primary text-sm">
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M12 5v14M5 12h14"/>
          </svg>
          New category
        </button>
      </div>

      {loading && categories.length === 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-32" />)}
        </div>
      ) : categories.length === 0 ? (
        <div className="card-warm p-12 text-center">
          <CategoriesEmptyIllustration className="w-56 mx-auto" />
          <p className="font-display italic text-xl text-walnut-700 dark:text-cream-100/80 mt-4">
            Start with a category or two.
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((c, i) => {
            const spent = spentByCategory.get(c.id) ?? 0
            const limit = c.budget_limit ? Number(c.budget_limit) : 0
            const pct = limit > 0 ? Math.min(100, (spent / limit) * 100) : 0
            const over = limit > 0 && spent > limit
            return (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 14, rotate: -1 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ delay: i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
                whileHover={{ y: -3 }}
                className={[
                  'card-warm p-5 group cursor-pointer relative overflow-hidden',
                  over && 'animate-pulse-glow',
                ].filter(Boolean).join(' ')}
                onClick={() => { setEditing(c); setFormOpen(true) }}
              >
                {over && (
                  <span className="absolute top-3 right-3 text-[10px] uppercase tracking-[0.18em] font-medium px-2 py-0.5 rounded-full bg-terracotta-500 text-cream-50">
                    Over
                  </span>
                )}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                       style={{ background: `${c.color}24` }}>
                    {c.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-xl text-walnut-900 dark:text-cream-50 truncate">
                      {c.name}
                    </div>
                    <div className="text-xs text-walnut-500 dark:text-walnut-300">
                      {limit > 0
                        ? `${formatMoney(spent, currency, { compact: true })} of ${formatMoney(limit, currency, { compact: true })}`
                        : `${formatMoney(spent, currency, { compact: true })} spent`}
                    </div>
                  </div>
                </div>

                <div className="mt-4 h-2 rounded-full overflow-hidden bg-walnut-700/10 dark:bg-cream-50/10">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: over ? '#c46844' : c.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${limit > 0 ? pct : (spent > 0 ? 100 : 0)}%` }}
                    transition={{ duration: 0.9, delay: 0.1 + i * 0.04, ease: 'easeOut' }}
                  />
                </div>

                <div className="mt-3 flex justify-between items-center text-xs">
                  <span className="text-walnut-500 dark:text-walnut-300">
                    {limit > 0 ? `${Math.round(pct)}% of budget` : 'No budget set'}
                  </span>
                  <button
                    onClick={(e) => { e.stopPropagation(); setConfirmDelete(c) }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-terracotta-500 hover:text-terracotta-700"
                    aria-label="Delete category"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                    </svg>
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>
      )}

      <CategoryFormModal
        open={formOpen}
        onClose={() => { setFormOpen(false); setEditing(null) }}
        editing={editing}
      />
      <ConfirmDialog
        open={!!confirmDelete}
        title={`Remove "${confirmDelete?.name}"?`}
        description="Expenses in this category will become uncategorized but will not be deleted."
        confirmText="Yes, remove"
        destructive
        onClose={() => setConfirmDelete(null)}
        onConfirm={() => confirmDelete && onDelete(confirmDelete)}
      />
    </div>
  )
}
