import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useProfile } from '../providers/ProfileProvider'
import { useAuth } from '../providers/AuthProvider'
import { useTheme } from '../providers/ThemeProvider'
import { CURRENCIES } from '../lib/currency'
import type { CurrencyCode } from '../types/database'
import { useToast } from '../providers/ToastProvider'
import { ThemeToggle } from '../components/ThemeToggle'

export function Settings() {
  const { profile, updateCurrency } = useProfile()
  const { user, signOut } = useAuth()
  const { theme } = useTheme()
  const toast = useToast()
  const navigate = useNavigate()

  const handleCurrency = async (c: CurrencyCode) => {
    await updateCurrency(c)
    toast.push(`Currency set to ${c}`, 'success')
  }

  const handleSignOut = async () => {
    await signOut()
    toast.push('Signed out.', 'info')
    navigate('/', { replace: true })
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.22em] text-walnut-500 dark:text-walnut-300">Preferences</p>
        <h1 className="font-display text-3xl sm:text-4xl text-walnut-900 dark:text-cream-50 mt-1">
          Tune your <span className="italic font-light">ledger</span>
        </h1>
      </div>

      {/* Account */}
      <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }} className="card-warm p-6">
        <h2 className="font-display text-xl text-walnut-900 dark:text-cream-50">Account</h2>
        <div className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
          <span className="text-walnut-500 dark:text-walnut-300">Signed in as</span>
          <span className="text-walnut-900 dark:text-cream-50 font-medium truncate">{user?.email}</span>
        </div>
      </motion.section>

      {/* Currency */}
      <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.05 }} className="card-warm p-6">
        <h2 className="font-display text-xl text-walnut-900 dark:text-cream-50">Currency</h2>
        <p className="text-sm text-walnut-600 dark:text-cream-100/70 mt-1">
          Used everywhere across your ledger.
        </p>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-2">
          {CURRENCIES.map((c) => {
            const active = profile?.currency === c.code
            return (
              <motion.button
                key={c.code} type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => handleCurrency(c.code)}
                className={[
                  'rounded-xl px-3 py-3 border transition-all text-left',
                  active
                    ? 'border-amber-500 bg-amber-50 dark:bg-amber-500/10'
                    : 'border-walnut-700/10 dark:border-cream-50/10 hover:border-walnut-700/20',
                ].join(' ')}
              >
                <div className="display-num text-2xl text-walnut-900 dark:text-cream-50">{c.symbol}</div>
                <div className="text-xs text-walnut-600 dark:text-cream-100/70">{c.code}</div>
              </motion.button>
            )
          })}
        </div>
      </motion.section>

      {/* Theme */}
      <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.1 }} className="card-warm p-6 flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl text-walnut-900 dark:text-cream-50">Appearance</h2>
          <p className="text-sm text-walnut-600 dark:text-cream-100/70 mt-1">
            Currently using <span className="font-medium">{theme}</span> mode.
          </p>
        </div>
        <ThemeToggle />
      </motion.section>

      {/* Sign out */}
      <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.15 }} className="card-warm p-6">
        <h2 className="font-display text-xl text-walnut-900 dark:text-cream-50">Session</h2>
        <p className="text-sm text-walnut-600 dark:text-cream-100/70 mt-1">
          You can sign back in any time — your records remain.
        </p>
        <button
          onClick={handleSignOut}
          className="mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 border border-terracotta-500/30 text-terracotta-700 dark:text-terracotta-300 hover:bg-terracotta-500/10 transition-all font-medium"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>
          </svg>
          Sign out
        </button>
      </motion.section>
    </div>
  )
}
