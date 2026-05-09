import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { format, parseISO, startOfMonth, endOfMonth } from 'date-fns'
import { useExpenses } from '../hooks/useExpenses'
import { useCategories } from '../hooks/useCategories'
import { useProfile } from '../providers/ProfileProvider'
import { formatMoney } from '../lib/currency'
import { ExpenseFormModal } from '../components/ExpenseFormModal'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { ReceiptEmptyIllustration } from '../components/illustrations'
import { Skeleton } from '../components/Skeleton'
import { useToast } from '../providers/ToastProvider'
import type { ExpenseWithCategory } from '../types/database'

export function Expenses() {
  const today = new Date()
  const [month, setMonth] = useState<string>(format(today, 'yyyy-MM'))
  const [categoryId, setCategoryId] = useState<string>('')
  const monthDate = parseISO(`${month}-01`)
  const { expenses, loading, remove } = useExpenses({
    startDate: format(startOfMonth(monthDate), 'yyyy-MM-dd'),
    endDate: format(endOfMonth(monthDate), 'yyyy-MM-dd'),
    categoryId: categoryId || undefined,
  })
  const { categories } = useCategories()
  const { profile } = useProfile()
  const currency = profile?.currency ?? 'INR'
  const toast = useToast()

  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<ExpenseWithCategory | null>(null)
  const [confirmDelete, setConfirmDelete] = useState<ExpenseWithCategory | null>(null)

  const grouped = useMemo(() => {
    const map = new Map<string, ExpenseWithCategory[]>()
    for (const e of expenses) {
      const k = e.date
      const arr = map.get(k) ?? []
      arr.push(e)
      map.set(k, arr)
    }
    return Array.from(map.entries()).sort((a, b) => (a[0] < b[0] ? 1 : -1))
  }, [expenses])

  const total = expenses.reduce((s, e) => s + Number(e.amount), 0)

  const onDelete = async (e: ExpenseWithCategory) => {
    try {
      await remove(e.id)
      toast.push('Entry removed.', 'success')
    } catch (err) {
      toast.push(err instanceof Error ? err.message : 'Could not delete', 'error')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-walnut-500 dark:text-walnut-300">All entries</p>
          <h1 className="font-display text-3xl sm:text-4xl text-walnut-900 dark:text-cream-50 mt-1">
            Your <span className="italic font-light">expense</span> ledger
          </h1>
        </div>
        <div className="text-right">
          <p className="text-xs uppercase tracking-[0.22em] text-walnut-500 dark:text-walnut-300">
            {format(monthDate, 'MMMM yyyy')}
          </p>
          <p className="display-num text-2xl text-walnut-900 dark:text-cream-50">
            {formatMoney(total, currency)}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="card-warm p-4 flex flex-wrap gap-3 items-end">
        <div>
          <label className="label-warm">Month</label>
          <input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="input-warm w-[180px]"
          />
        </div>
        <div className="flex-1 min-w-[200px]">
          <label className="label-warm">Category</label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="input-warm appearance-none"
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* List */}
      {loading && expenses.length === 0 ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-16" />)}
        </div>
      ) : expenses.length === 0 ? (
        <div className="card-warm p-12 text-center">
          <ReceiptEmptyIllustration className="w-56 mx-auto" />
          <p className="font-display italic text-xl text-walnut-700 dark:text-cream-100/80 mt-4">
            Nothing to show for this period.
          </p>
          <p className="text-sm text-walnut-500 dark:text-walnut-300 mt-1">
            Try a different month, or add an entry below.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {grouped.map(([date, items], gi) => (
            <motion.div
              key={date}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: gi * 0.04, duration: 0.4 }}
            >
              <div className="flex items-baseline gap-3 mb-2 px-1">
                <span className="display-num text-lg text-walnut-900 dark:text-cream-50">
                  {format(parseISO(date), 'EEE, MMM d')}
                </span>
                <span className="flex-1 h-px bg-walnut-700/10 dark:bg-cream-50/10" />
                <span className="text-xs uppercase tracking-[0.18em] text-walnut-500 dark:text-walnut-300">
                  {formatMoney(items.reduce((s, e) => s + Number(e.amount), 0), currency, { compact: true })}
                </span>
              </div>
              <ul className="space-y-2">
                <AnimatePresence>
                  {items.map((e, i) => (
                    <motion.li
                      key={e.id}
                      layout
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30, height: 0, marginTop: 0 }}
                      transition={{ delay: gi * 0.04 + i * 0.04, duration: 0.32 }}
                      className="card-warm p-4 flex items-center gap-3 group hover:shadow-warm transition-shadow"
                    >
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                        style={{ background: `${e.category?.color ?? '#a18a72'}24` }}
                      >
                        {e.category?.icon ?? '📦'}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-walnut-900 dark:text-cream-50 font-medium truncate">
                          {e.note || e.category?.name || 'Expense'}
                        </div>
                        {e.note && e.category?.name && (
                          <div className="text-xs text-walnut-500 dark:text-walnut-300">
                            {e.category.name}
                          </div>
                        )}
                      </div>
                      <div className="display-num text-lg text-walnut-900 dark:text-cream-50 tabular-nums">
                        {formatMoney(Number(e.amount), currency)}
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => { setEditing(e); setFormOpen(true) }}
                          className="p-2 rounded-lg hover:bg-walnut-700/5 dark:hover:bg-cream-50/5 text-walnut-600 dark:text-cream-100/70"
                          aria-label="Edit"
                        >
                          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 20h9M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4z"/>
                          </svg>
                        </button>
                        <button
                          onClick={() => setConfirmDelete(e)}
                          className="p-2 rounded-lg hover:bg-terracotta-100/50 text-terracotta-500"
                          aria-label="Delete"
                        >
                          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                          </svg>
                        </button>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </motion.div>
          ))}
        </div>
      )}

      {/* FAB */}
      <motion.button
        onClick={() => { setEditing(null); setFormOpen(true) }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-20 md:bottom-8 right-6 z-20 h-14 w-14 rounded-full
                   bg-walnut-900 dark:bg-amber-300 text-cream-50 dark:text-ink-950
                   shadow-warm flex items-center justify-center"
        aria-label="Add expense"
      >
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M12 5v14M5 12h14"/>
        </svg>
      </motion.button>

      <ExpenseFormModal
        open={formOpen}
        onClose={() => { setFormOpen(false); setEditing(null) }}
        editing={editing}
      />
      <ConfirmDialog
        open={!!confirmDelete}
        title="Remove this entry?"
        description="This expense will be permanently deleted from your ledger."
        confirmText="Yes, remove"
        destructive
        onClose={() => setConfirmDelete(null)}
        onConfirm={() => confirmDelete && onDelete(confirmDelete)}
      />
    </div>
  )
}
