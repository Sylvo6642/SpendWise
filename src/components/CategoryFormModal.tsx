import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Modal } from './Modal'
import { useCategories } from '../hooks/useCategories'
import { useToast } from '../providers/ToastProvider'
import { useProfile } from '../providers/ProfileProvider'
import { symbolFor } from '../lib/currency'
import type { Category } from '../types/database'
import { WarmSpinner } from './illustrations'

const PALETTE = ['#dfa12c', '#c2851b', '#9a6612', '#c46844', '#8e4426', '#7a8c5d', '#4f5e3b', '#523c2a', '#a18a72']
const ICONS = ['🍔','🛒','🚗','🏠','💊','🎬','📚','🎁','✈️','💼','☕','🏋️','💡','📦','🐾','🎮','🍷','✂️']

const schema = z.object({
  name: z.string().min(1, 'Give it a name'),
  icon: z.string().min(1),
  color: z.string().min(1),
  budget_limit: z
    .string()
    .optional()
    .refine(
      (v) => v === undefined || v === '' || (!Number.isNaN(Number(v)) && Number(v) >= 0),
      'Enter a non-negative number',
    ),
})
type Values = z.infer<typeof schema>

interface Props {
  open: boolean
  onClose: () => void
  editing?: Category | null
}

export function CategoryFormModal({ open, onClose, editing }: Props) {
  const { create, update } = useCategories()
  const toast = useToast()
  const { profile } = useProfile()
  const currency = profile?.currency ?? 'INR'

  const { register, handleSubmit, reset, watch, setValue, formState: { errors, isSubmitting } } =
    useForm<Values>({
      resolver: zodResolver(schema),
      defaultValues: { name: '', icon: '📦', color: '#dfa12c', budget_limit: '' },
    })

  useEffect(() => {
    if (open) {
      reset({
        name: editing?.name ?? '',
        icon: editing?.icon ?? '📦',
        color: editing?.color ?? '#dfa12c',
        budget_limit: editing?.budget_limit != null ? String(editing.budget_limit) : '',
      })
    }
  }, [open, editing, reset])

  const icon = watch('icon')
  const color = watch('color')

  const onSubmit = async (v: Values) => {
    try {
      const payload = {
        name: v.name,
        icon: v.icon,
        color: v.color,
        budget_limit:
          !v.budget_limit || v.budget_limit === '' ? null : Number(v.budget_limit),
      }
      if (editing) await update(editing.id, payload)
      else await create(payload)
      toast.push(editing ? 'Category updated.' : 'Category added.', 'success')
      onClose()
    } catch (e) {
      toast.push(e instanceof Error ? e.message : 'Could not save', 'error')
    }
  }

  return (
    <Modal open={open} onClose={onClose} className="max-w-md">
      <form onSubmit={handleSubmit(onSubmit)} className="p-6 sm:p-7">
        <div className="flex items-baseline justify-between mb-2">
          <p className="text-[11px] uppercase tracking-[0.22em] text-walnut-500 dark:text-walnut-300">
            {editing ? 'Editing category' : 'New category'}
          </p>
          <button type="button" onClick={onClose} className="text-walnut-500 hover:text-walnut-900 dark:hover:text-cream-50 text-xl leading-none">×</button>
        </div>
        <h2 className="font-display text-2xl text-walnut-900 dark:text-cream-50">
          {editing ? 'Refine this category' : 'Add a category'}
        </h2>

        {/* Preview */}
        <div className="mt-5 flex items-center gap-3 p-4 rounded-xl border border-walnut-700/10 dark:border-cream-50/10 bg-cream-50/40 dark:bg-ink-800/40">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
               style={{ background: `${color}24`, color }}>
            {icon}
          </div>
          <div className="flex-1">
            <div className="text-walnut-900 dark:text-cream-50 font-medium">{watch('name') || 'Category name'}</div>
            <div className="h-1.5 bg-walnut-700/10 dark:bg-cream-50/10 rounded-full overflow-hidden mt-2">
              <motion.div className="h-full rounded-full" style={{ background: color }}
                          initial={{ width: 0 }} animate={{ width: '40%' }}
                          transition={{ duration: 0.6 }}/>
            </div>
          </div>
        </div>

        <label className="label-warm mt-5">Name</label>
        <input {...register('name')} className="input-warm" placeholder="e.g. Groceries" />
        {errors.name && <p className="text-xs text-terracotta-500 mt-1.5">{errors.name.message}</p>}

        <label className="label-warm mt-5">Icon</label>
        <div className="grid grid-cols-9 gap-1.5">
          {ICONS.map((i) => (
            <button key={i} type="button"
                    onClick={() => setValue('icon', i, { shouldValidate: true })}
                    className={[
                      'h-10 rounded-lg text-xl transition-all',
                      icon === i
                        ? 'bg-walnut-900 dark:bg-amber-300 scale-105 shadow-warm'
                        : 'bg-cream-100/60 dark:bg-ink-800/60 hover:bg-cream-100',
                    ].join(' ')}>
              {i}
            </button>
          ))}
        </div>

        <label className="label-warm mt-5">Color</label>
        <div className="flex flex-wrap gap-2">
          {PALETTE.map((c) => (
            <button key={c} type="button"
                    onClick={() => setValue('color', c, { shouldValidate: true })}
                    className={[
                      'h-9 w-9 rounded-full transition-all',
                      color === c ? 'ring-2 ring-offset-2 ring-walnut-900 dark:ring-amber-300 dark:ring-offset-ink-900 scale-110' : 'hover:scale-105',
                    ].join(' ')}
                    style={{ background: c }} aria-label={c} />
          ))}
        </div>

        <label className="label-warm mt-5">Monthly budget ({symbolFor(currency)}) — optional</label>
        <input type="number" step="0.01" inputMode="decimal" {...register('budget_limit')}
               className="input-warm" placeholder="Leave blank for no budget" />

        <button type="submit" disabled={isSubmitting} className="btn-primary w-full mt-7">
          {isSubmitting ? <WarmSpinner className="w-5 h-5" /> : editing ? 'Save changes' : 'Add category'}
        </button>
      </form>
    </Modal>
  )
}
