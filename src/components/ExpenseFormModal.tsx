import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { format } from 'date-fns'
import { Modal } from './Modal'
import { useCategories } from '../hooks/useCategories'
import { useProfile } from '../providers/ProfileProvider'
import { symbolFor } from '../lib/currency'
import { useToast } from '../providers/ToastProvider'
import type { Expense, ExpenseWithCategory } from '../types/database'
import { useExpenses } from '../hooks/useExpenses'
import { WarmSpinner } from './illustrations'

const schema = z.object({
  amount: z
    .string()
    .min(1, 'Enter an amount')
    .refine((v) => !Number.isNaN(Number(v)) && Number(v) > 0, 'Enter an amount greater than zero'),
  category_id: z.string().min(1, 'Pick a category'),
  date: z.string().min(1, 'Pick a date'),
  note: z.string().optional(),
})
type Values = z.infer<typeof schema>

interface Props {
  open: boolean
  onClose: () => void
  editing?: ExpenseWithCategory | null
  onSaved?: () => void
}

export function ExpenseFormModal({ open, onClose, editing, onSaved }: Props) {
  const { categories } = useCategories()
  const { profile } = useProfile()
  const currency = profile?.currency ?? 'INR'
  const { create, update } = useExpenses()
  const toast = useToast()
  const [success, setSuccess] = useState(false)

  const { register, handleSubmit, setValue, watch, reset, formState: { errors, isSubmitting } } =
    useForm<Values>({
      resolver: zodResolver(schema),
      defaultValues: {
        amount: '',
        category_id: '',
        date: format(new Date(), 'yyyy-MM-dd'),
        note: '',
      },
    })

  useEffect(() => {
    if (open) {
      reset({
        amount: editing ? String(editing.amount) : '',
        category_id: editing?.category_id ?? categories[0]?.id ?? '',
        date: editing?.date ?? format(new Date(), 'yyyy-MM-dd'),
        note: editing?.note ?? '',
      })
      setSuccess(false)
    }
  }, [open, editing, reset, categories])

  const selectedCategory = watch('category_id')

  const onSubmit = async (v: Values) => {
    try {
      const payload: Omit<Expense, 'id' | 'user_id' | 'created_at'> = {
        amount: Number(v.amount),
        category_id: v.category_id || null,
        date: v.date,
        note: v.note?.trim() || null,
      }
      if (editing) {
        await update(editing.id, payload)
      } else {
        await create(payload)
      }
      setSuccess(true)
      toast.push(editing ? 'Entry updated.' : 'Entry recorded.', 'success')
      onSaved?.()
      setTimeout(() => onClose(), 700)
    } catch (e) {
      toast.push(e instanceof Error ? e.message : 'Could not save', 'error')
    }
  }

  return (
    <Modal open={open} onClose={onClose} className="p-0 overflow-hidden" align="bottom">
      {success ? (
        <SuccessBurst editing={!!editing} />
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 sm:p-7">
          <div className="flex items-baseline justify-between mb-2">
            <p className="text-[11px] uppercase tracking-[0.22em] text-walnut-500 dark:text-walnut-300">
              {editing ? 'Editing entry' : 'New entry'}
            </p>
            <button type="button" onClick={onClose}
                    className="text-walnut-500 dark:text-walnut-300 hover:text-walnut-900 dark:hover:text-cream-50 text-xl leading-none">
              ×
            </button>
          </div>
          <h2 className="font-display text-2xl text-walnut-900 dark:text-cream-50">
            {editing ? 'Update this expense' : 'Record an expense'}
          </h2>

          {/* Amount */}
          <div className="mt-5">
            <label className="label-warm">Amount</label>
            <div className="flex items-stretch rounded-xl border border-walnut-700/15 dark:border-cream-50/10 overflow-hidden bg-cream-50/60 dark:bg-ink-800/60 focus-within:border-amber-500 focus-within:ring-2 focus-within:ring-amber-500/20 transition-all">
              <span className="px-4 flex items-center display-num text-2xl text-walnut-700 dark:text-cream-100 border-r border-walnut-700/10 dark:border-cream-50/10 bg-cream-100/50 dark:bg-ink-700/50">
                {symbolFor(currency)}
              </span>
              <input
                type="number" step="0.01" inputMode="decimal" autoFocus
                {...register('amount')}
                className="flex-1 px-4 py-3 bg-transparent display-num text-2xl text-walnut-900 dark:text-cream-50 placeholder-walnut-300 focus:outline-none"
                placeholder="0.00"
              />
            </div>
            {errors.amount && <p className="text-xs text-terracotta-500 mt-1.5">{errors.amount.message}</p>}
          </div>

          {/* Category pills */}
          <div className="mt-5">
            <label className="label-warm">Category</label>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => {
                const active = selectedCategory === c.id
                return (
                  <motion.button
                    key={c.id}
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setValue('category_id', c.id, { shouldValidate: true })}
                    className={[
                      'flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-all',
                      'border',
                      active
                        ? 'border-walnut-900 dark:border-amber-300 bg-walnut-900 dark:bg-amber-300 text-cream-50 dark:text-ink-950'
                        : 'border-walnut-700/15 dark:border-cream-50/15 bg-cream-50/40 dark:bg-ink-800/40 text-walnut-700 dark:text-cream-100 hover:border-walnut-700/30',
                    ].join(' ')}
                  >
                    <span>{c.icon}</span>
                    <span>{c.name}</span>
                  </motion.button>
                )
              })}
            </div>
            {errors.category_id && <p className="text-xs text-terracotta-500 mt-1.5">{errors.category_id.message}</p>}
          </div>

          {/* Date + Note */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div>
              <label className="label-warm">Date</label>
              <input type="date" {...register('date')} className="input-warm" />
            </div>
            <div>
              <label className="label-warm">Note (optional)</label>
              <input {...register('note')} className="input-warm" placeholder="coffee, gift, ..." />
            </div>
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full mt-7">
            {isSubmitting ? <WarmSpinner className="w-5 h-5" /> : editing ? 'Save changes' : 'Record entry'}
          </button>
        </form>
      )}
    </Modal>
  )
}

function SuccessBurst({ editing }: { editing: boolean }) {
  return (
    <div className="p-12 flex flex-col items-center justify-center">
      <motion.svg
        viewBox="0 0 100 100" className="w-20 h-20"
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 14 }}
      >
        <circle cx="50" cy="50" r="44" fill="#7a8c5d" opacity="0.15"/>
        <circle cx="50" cy="50" r="32" fill="#7a8c5d"/>
        <motion.path
          d="M34 52 l12 12 22 -26"
          stroke="#fbf7f0" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.4, delay: 0.15 }}
        />
        {[...Array(8)].map((_, i) => {
          const angle = (i / 8) * Math.PI * 2
          const x = 50 + Math.cos(angle) * 60
          const y = 50 + Math.sin(angle) * 60
          return (
            <motion.circle
              key={i}
              cx={50} cy={50} r="2" fill="#dfa12c"
              initial={{ cx: 50, cy: 50, opacity: 0 }}
              animate={{ cx: x, cy: y, opacity: [1, 0] }}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.02 }}
            />
          )
        })}
      </motion.svg>
      <p className="mt-4 font-display text-xl text-walnut-900 dark:text-cream-50">
        {editing ? 'Updated.' : 'Recorded.'}
      </p>
      <p className="text-sm text-walnut-500 dark:text-walnut-300">Added to your ledger.</p>
    </div>
  )
}
