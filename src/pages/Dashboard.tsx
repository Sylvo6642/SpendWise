import { useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from 'recharts'
import { format, startOfMonth, endOfMonth, subMonths, isWithinInterval, parseISO } from 'date-fns'
import { useExpenses } from '../hooks/useExpenses'
import { useCategories } from '../hooks/useCategories'
import { useProfile } from '../providers/ProfileProvider'
import { useCountUp } from '../hooks/useCountUp'
import { formatMoney, symbolFor } from '../lib/currency'
import { Skeleton } from '../components/Skeleton'
import { ReceiptEmptyIllustration } from '../components/illustrations'
import { Link } from 'react-router-dom'
import type { ExpenseWithCategory } from '../types/database'

export function Dashboard() {
  const { profile } = useProfile()
  const currency = profile?.currency ?? 'INR'
  const today = new Date()
  const monthStart = startOfMonth(today)
  const monthEnd = endOfMonth(today)

  const { expenses, loading } = useExpenses({
    startDate: format(subMonths(monthStart, 5), 'yyyy-MM-dd'),
    endDate: format(monthEnd, 'yyyy-MM-dd'),
  })
  const { categories } = useCategories()

  const monthExpenses = useMemo(
    () => expenses.filter((e) =>
      isWithinInterval(parseISO(e.date), { start: monthStart, end: monthEnd }),
    ),
    [expenses, monthStart, monthEnd],
  )
  const totalThisMonth = monthExpenses.reduce((s, e) => s + Number(e.amount), 0)
  const biggest = monthExpenses.reduce<ExpenseWithCategory | null>(
    (max, e) => (!max || Number(e.amount) > Number(max.amount) ? e : max),
    null,
  )

  // Spending by category for donut
  const byCategory = useMemo(() => {
    const map = new Map<string, { name: string; color: string; icon: string; value: number }>()
    for (const e of monthExpenses) {
      const key = e.category?.id ?? 'uncategorized'
      const cur = map.get(key) ?? {
        name: e.category?.name ?? 'Uncategorized',
        color: e.category?.color ?? '#a18a72',
        icon: e.category?.icon ?? '📦',
        value: 0,
      }
      cur.value += Number(e.amount)
      map.set(key, cur)
    }
    return Array.from(map.values()).sort((a, b) => b.value - a.value)
  }, [monthExpenses])

  const topCategory = byCategory[0] ?? null

  // Last 6 months trend
  const monthlyTrend = useMemo(() => {
    const arr: { label: string; total: number; key: string }[] = []
    for (let i = 5; i >= 0; i--) {
      const ref = subMonths(today, i)
      const s = startOfMonth(ref); const e = endOfMonth(ref)
      const total = expenses
        .filter((x) => isWithinInterval(parseISO(x.date), { start: s, end: e }))
        .reduce((sum, x) => sum + Number(x.amount), 0)
      arr.push({ label: format(ref, 'MMM'), total, key: format(ref, 'yyyy-MM') })
    }
    return arr
  }, [expenses, today])

  // Budget health: % of categories within their budget
  const budgetHealth = useMemo(() => {
    const withBudgets = categories.filter((c) => c.budget_limit && c.budget_limit > 0)
    if (withBudgets.length === 0) return null
    const ok = withBudgets.filter((c) => {
      const spent = monthExpenses
        .filter((e) => e.category_id === c.id)
        .reduce((s, e) => s + Number(e.amount), 0)
      return spent <= (c.budget_limit ?? 0)
    }).length
    return Math.round((ok / withBudgets.length) * 100)
  }, [categories, monthExpenses])

  if (loading && expenses.length === 0) return <DashboardSkeleton />

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-walnut-500 dark:text-walnut-300">
            {format(today, 'EEEE · MMMM yyyy')}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl text-walnut-900 dark:text-cream-50 mt-1">
            Your <span className="italic font-light">ledger</span>, at a glance.
          </h1>
        </div>
        <Link to="/app/expenses" className="btn-ghost text-sm underline-offset-4 hover:underline">
          See full history →
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total this month"
          big={<MoneyCount value={totalThisMonth} currency={currency} />}
          accent="amber"
          delay={0}
        />
        <StatCard
          label="Biggest expense"
          big={
            biggest ? (
              <span className="display-num text-3xl text-walnut-900 dark:text-cream-50">
                {formatMoney(Number(biggest.amount), currency, { compact: true })}
              </span>
            ) : <DashEmpty />
          }
          sub={biggest ? `${biggest.category?.icon ?? '📦'} ${biggest.category?.name ?? 'Uncategorized'}` : null}
          accent="terracotta"
          delay={0.05}
        />
        <StatCard
          label="Most spent on"
          big={
            topCategory ? (
              <div className="flex items-center gap-2">
                <span className="text-3xl">{topCategory.icon}</span>
                <span className="font-display text-2xl text-walnut-900 dark:text-cream-50 truncate">
                  {topCategory.name}
                </span>
              </div>
            ) : <DashEmpty />
          }
          sub={topCategory ? formatMoney(topCategory.value, currency, { compact: true }) : null}
          accent="sage"
          delay={0.1}
        />
        <StatCard
          label="Budget health"
          big={
            budgetHealth !== null ? (
              <span className="display-num text-3xl text-walnut-900 dark:text-cream-50">
                {budgetHealth}<span className="text-lg text-walnut-500">%</span>
              </span>
            ) : <DashEmpty />
          }
          sub={budgetHealth !== null
            ? budgetHealth >= 75 ? 'On track' : budgetHealth >= 50 ? 'Watch closely' : 'Over budget'
            : 'Set budgets in Categories'}
          accent={budgetHealth !== null && budgetHealth < 50 ? 'terracotta' : 'amber'}
          delay={0.15}
        />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-[1fr_1.4fr] gap-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="card-warm p-6"
        >
          <div className="flex items-baseline justify-between">
            <h3 className="font-display text-xl text-walnut-900 dark:text-cream-50">By category</h3>
            <span className="text-xs uppercase tracking-[0.18em] text-walnut-500 dark:text-walnut-300">
              {format(today, 'MMM')}
            </span>
          </div>
          {byCategory.length === 0 ? (
            <div className="py-12 text-center">
              <ReceiptEmptyIllustration className="w-44 mx-auto" />
              <p className="text-sm text-walnut-600 dark:text-cream-100/70 mt-2 font-display italic">
                No spending recorded yet this month.
              </p>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-[1fr_1fr] gap-4 items-center">
              <div className="h-[220px] relative">
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={byCategory}
                      dataKey="value"
                      innerRadius={62}
                      outerRadius={92}
                      paddingAngle={2}
                      strokeWidth={0}
                      animationDuration={900}
                    >
                      {byCategory.map((c, i) => (
                        <Cell key={i} fill={c.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={((v: number) => formatMoney(v, currency)) as never}
                      contentStyle={{ borderRadius: 12 }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-walnut-500 dark:text-walnut-300">
                    Total
                  </span>
                  <span className="display-num text-xl text-walnut-900 dark:text-cream-50">
                    {formatMoney(totalThisMonth, currency, { compact: true })}
                  </span>
                </div>
              </div>
              <ul className="space-y-2 text-sm max-h-[220px] overflow-y-auto pr-1">
                {byCategory.slice(0, 6).map((c, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.05 }}
                    className="flex items-center gap-2.5"
                  >
                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: c.color }} />
                    <span className="truncate text-walnut-700 dark:text-cream-100/85 flex-1">
                      {c.icon} {c.name}
                    </span>
                    <span className="display-num text-walnut-900 dark:text-cream-50 tabular-nums">
                      {formatMoney(c.value, currency, { compact: true })}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="card-warm p-6"
        >
          <div className="flex items-baseline justify-between">
            <h3 className="font-display text-xl text-walnut-900 dark:text-cream-50">
              The last six months
            </h3>
            <span className="text-xs uppercase tracking-[0.18em] text-walnut-500 dark:text-walnut-300">
              monthly · {symbolFor(currency)}
            </span>
          </div>
          <div className="h-[260px] mt-4 -mx-2">
            <ResponsiveContainer>
              <BarChart data={monthlyTrend} margin={{ top: 8, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="bar-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#dfa12c" />
                    <stop offset="1" stopColor="#c46844" />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(107,81,58,0.12)" vertical={false} strokeDasharray="3 4" />
                <XAxis dataKey="label" tick={{ fill: '#86694e', fontSize: 12 }} axisLine={false} tickLine={false}/>
                <YAxis
                  tick={{ fill: '#86694e', fontSize: 11 }}
                  axisLine={false} tickLine={false}
                  tickFormatter={(v) => formatMoney(v, currency, { compact: true }).replace(symbolFor(currency), '')}
                  width={48}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(194,133,27,0.08)' }}
                  formatter={((v: number) => formatMoney(v, currency)) as never}
                />
                <Bar dataKey="total" fill="url(#bar-fill)" radius={[8, 8, 0, 0]} animationDuration={900}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Recent expenses */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        className="card-warm p-6"
      >
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="font-display text-xl text-walnut-900 dark:text-cream-50">Recent entries</h3>
          <Link to="/app/expenses" className="text-sm text-walnut-600 dark:text-cream-100/70 hover:text-walnut-900 dark:hover:text-cream-50 underline-offset-4 hover:underline">
            View all
          </Link>
        </div>
        {expenses.length === 0 ? (
          <div className="py-10 text-center">
            <ReceiptEmptyIllustration className="w-52 mx-auto" />
            <p className="font-display italic text-walnut-700 dark:text-cream-100/80 mt-3">
              An empty page is just a beginning.
            </p>
            <p className="text-sm text-walnut-500 dark:text-walnut-300 mt-1">
              Tap the + button to record your first expense.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-walnut-700/10 dark:divide-cream-50/10">
            {expenses.slice(0, 5).map((e, i) => (
              <motion.li
                key={e.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.06 }}
                className="flex items-center gap-3 py-3"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                  style={{ background: `${e.category?.color ?? '#a18a72'}22` }}
                >
                  {e.category?.icon ?? '📦'}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-walnut-900 dark:text-cream-50 font-medium truncate">
                    {e.note || e.category?.name || 'Expense'}
                  </div>
                  <div className="text-xs text-walnut-500 dark:text-walnut-300">
                    {format(parseISO(e.date), 'MMM d, yyyy')}
                    {e.note && e.category?.name ? ` · ${e.category.name}` : ''}
                  </div>
                </div>
                <div className="display-num text-lg text-walnut-900 dark:text-cream-50 tabular-nums">
                  {formatMoney(Number(e.amount), currency)}
                </div>
              </motion.li>
            ))}
          </ul>
        )}
      </motion.div>
    </div>
  )
}

function StatCard({
  label, big, sub, accent = 'amber', delay = 0,
}: {
  label: string; big: React.ReactNode; sub?: React.ReactNode | null
  accent?: 'amber' | 'terracotta' | 'sage'; delay?: number
}) {
  const accentColor = accent === 'terracotta' ? '#c46844' : accent === 'sage' ? '#7a8c5d' : '#c2851b'
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const }}
      className="card-warm p-5 relative overflow-hidden"
    >
      <span
        className="absolute top-0 left-0 w-12 h-1.5 rounded-br-full"
        style={{ background: accentColor }}
      />
      <p className="text-[11px] uppercase tracking-[0.2em] text-walnut-500 dark:text-walnut-300">
        {label}
      </p>
      <div className="mt-3">{big}</div>
      {sub && <p className="text-xs text-walnut-600 dark:text-cream-100/65 mt-2">{sub}</p>}
    </motion.div>
  )
}

function MoneyCount({ value, currency }: { value: number; currency: 'INR'|'USD'|'EUR'|'GBP'|'AED' }) {
  const v = useCountUp(value, 1100)
  return (
    <span className="display-num text-3xl text-walnut-900 dark:text-cream-50 tabular-nums">
      {formatMoney(v, currency, { compact: false })}
    </span>
  )
}

function DashEmpty() {
  return (
    <span className="display-num text-3xl text-walnut-300 dark:text-walnut-500">—</span>
  )
}

function DashboardSkeleton() {
  return (
    <div className="space-y-8">
      <Skeleton className="h-10 w-64" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-28" />)}
      </div>
      <div className="grid lg:grid-cols-[1fr_1.4fr] gap-4">
        <Skeleton className="h-72" /><Skeleton className="h-72" />
      </div>
      <Skeleton className="h-64" />
    </div>
  )
}
