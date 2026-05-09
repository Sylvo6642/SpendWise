import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Logo, Wordmark } from '../components/Logo'
import { CURRENCIES } from '../lib/currency'
import type { CurrencyCode } from '../types/database'
import { useProfile } from '../providers/ProfileProvider'
import { useAuth } from '../providers/AuthProvider'
import { useToast } from '../providers/ToastProvider'
import { WarmSpinner } from '../components/illustrations'

export function Onboarding() {
  const { user, loading } = useAuth()
  const { profile, completeOnboarding } = useProfile()
  const navigate = useNavigate()
  const toast = useToast()
  const [picked, setPicked] = useState<CurrencyCode>('INR')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!loading && !user) navigate('/', { replace: true })
    if (profile?.onboarded) navigate('/app', { replace: true })
    if (profile?.currency) setPicked(profile.currency)
  }, [loading, user, profile, navigate])

  const onContinue = async () => {
    setSubmitting(true)
    try {
      await completeOnboarding(picked)
      toast.push('Your ledger is ready.', 'success')
      navigate('/app', { replace: true })
    } catch {
      toast.push('Could not save preferences', 'error')
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen relative">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(800px 500px at 50% 0%, rgba(244,212,136,0.4), transparent 60%),' +
            'linear-gradient(180deg, #fbf7f0 0%, #f6efe1 100%)',
        }}
      />
      <div
        className="absolute inset-0 -z-10 hidden dark:block"
        style={{
          background:
            'radial-gradient(800px 500px at 50% 0%, rgba(194,133,27,0.16), transparent 60%),' +
            'linear-gradient(180deg, #15100b 0%, #1d1610 100%)',
        }}
      />
      <header className="max-w-7xl mx-auto px-6 sm:px-10 py-6 flex items-center gap-2.5 text-walnut-900 dark:text-cream-50">
        <Logo size={28} />
        <Wordmark className="text-xl" />
      </header>

      <main className="max-w-xl mx-auto px-6 pt-8 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="card-warm p-8 sm:p-10"
        >
          <div className="text-xs uppercase tracking-[0.22em] text-walnut-500 dark:text-walnut-300">
            One small choice
          </div>
          <h1 className="font-display text-3xl sm:text-4xl text-walnut-900 dark:text-cream-50 mt-3 leading-tight">
            Which currency do you keep?
          </h1>
          <p className="mt-3 text-walnut-700 dark:text-cream-100/75">
            We'll use this throughout your ledger. You can change it any time in settings.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CURRENCIES.map((c, idx) => {
              const active = picked === c.code
              return (
                <motion.button
                  key={c.code}
                  type="button"
                  onClick={() => setPicked(c.code)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + idx * 0.06, duration: 0.4 }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className={[
                    'relative flex items-center gap-4 rounded-xl px-4 py-4 text-left',
                    'border transition-all duration-200',
                    active
                      ? 'border-amber-500 bg-amber-50 dark:bg-amber-500/10 shadow-warm'
                      : 'border-walnut-700/10 dark:border-cream-50/10 bg-cream-50/40 dark:bg-ink-800/40 hover:border-walnut-700/20',
                  ].join(' ')}
                >
                  <span className="display-num text-3xl text-walnut-900 dark:text-cream-50 w-10 text-center">
                    {c.symbol}
                  </span>
                  <div>
                    <div className="font-medium text-walnut-900 dark:text-cream-50">{c.code}</div>
                    <div className="text-sm text-walnut-600 dark:text-cream-100/70">{c.label}</div>
                  </div>
                  {active && (
                    <motion.div
                      layoutId="onboarding-pick"
                      className="absolute right-3 top-3 w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center"
                    >
                      <svg viewBox="0 0 16 16" className="w-3 h-3 text-cream-50">
                        <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </motion.div>
                  )}
                </motion.button>
              )
            })}
          </div>

          <button
            onClick={onContinue}
            disabled={submitting}
            className="btn-primary w-full mt-9"
          >
            {submitting ? <WarmSpinner className="w-5 h-5" /> : 'Open my ledger'}
          </button>
        </motion.div>
      </main>
    </div>
  )
}
