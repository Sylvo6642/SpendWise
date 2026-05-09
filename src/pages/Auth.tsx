import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Logo, Wordmark } from '../components/Logo'
import { ThemeToggle } from '../components/ThemeToggle'
import { supabase } from '../lib/supabase'
import { useToast } from '../providers/ToastProvider'
import { WarmSpinner } from '../components/illustrations'

const schema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(6, 'At least 6 characters'),
})
type FormValues = z.infer<typeof schema>

export function Auth() {
  const [params] = useSearchParams()
  const initialMode = params.get('mode') === 'login' ? 'login' : 'signup'
  const [mode, setMode] = useState<'signup' | 'login'>(initialMode)
  const [submitting, setSubmitting] = useState(false)
  const [oauthLoading, setOauthLoading] = useState(false)
  const navigate = useNavigate()
  const toast = useToast()

  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true)
    try {
      if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({
          email: values.email,
          password: values.password,
        })
        if (error) throw error
        toast.push('Welcome — your ledger is open.', 'success')
        navigate('/onboarding', { replace: true })
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: values.email,
          password: values.password,
        })
        if (error) throw error
        toast.push('Welcome back.', 'success')
        navigate('/app', { replace: true })
      }
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Something went wrong'
      toast.push(message, 'error')
    } finally {
      setSubmitting(false)
    }
  }

  const handleGoogle = async () => {
    setOauthLoading(true)
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}${import.meta.env.BASE_URL}app`,
        },
      })
      if (error) throw error
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Could not start Google sign-in'
      toast.push(message, 'error')
      setOauthLoading(false)
    }
  }

  return (
    <div className="min-h-screen relative">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(900px 500px at 80% 0%, rgba(244,212,136,0.45), transparent 60%),' +
            'linear-gradient(180deg, #fbf7f0 0%, #f6efe1 100%)',
        }}
      />
      <div
        className="absolute inset-0 -z-10 hidden dark:block"
        style={{
          background:
            'radial-gradient(900px 500px at 80% 0%, rgba(194,133,27,0.16), transparent 60%),' +
            'linear-gradient(180deg, #15100b 0%, #1d1610 100%)',
        }}
      />

      <header className="max-w-7xl mx-auto px-6 sm:px-10 py-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 text-walnut-900 dark:text-cream-50">
          <Logo size={30} />
          <Wordmark className="text-2xl" />
        </Link>
        <ThemeToggle />
      </header>

      <main className="max-w-md mx-auto px-6 pt-8 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
          className="card-warm p-8 sm:p-10"
        >
          <div className="text-xs uppercase tracking-[0.22em] text-walnut-500 dark:text-walnut-300 mb-3">
            {mode === 'signup' ? 'Open a new ledger' : 'Return to your ledger'}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl text-walnut-900 dark:text-cream-50 leading-tight">
            {mode === 'signup' ? (
              <>
                Begin your <span className="italic font-light">quiet</span> records.
              </>
            ) : (
              <>
                Welcome <span className="italic font-light">back.</span>
              </>
            )}
          </h1>

          <button
            onClick={handleGoogle}
            disabled={oauthLoading}
            className="mt-7 w-full flex items-center justify-center gap-3 rounded-xl py-3
                       border border-walnut-700/15 dark:border-cream-50/15
                       bg-cream-50 dark:bg-ink-800
                       hover:bg-cream-100 dark:hover:bg-ink-700
                       text-walnut-900 dark:text-cream-50 font-medium
                       transition-all active:scale-[0.99] disabled:opacity-60"
          >
            {oauthLoading ? <WarmSpinner className="w-4 h-4" /> : <GoogleIcon />}
            Continue with Google
          </button>

          <div className="my-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-walnut-700/10 dark:bg-cream-50/10" />
            <span className="text-xs uppercase tracking-[0.2em] text-walnut-500 dark:text-walnut-300">or</span>
            <div className="flex-1 h-px bg-walnut-700/10 dark:bg-cream-50/10" />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <label className="label-warm">Email</label>
            <input type="email" autoComplete="email" {...register('email')}
                   className="input-warm" placeholder="you@example.com" />
            <FieldError msg={errors.email?.message} />

            <label className="label-warm mt-5">Password</label>
            <input type="password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                   {...register('password')} className="input-warm" placeholder="••••••••" />
            <FieldError msg={errors.password?.message} />

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary w-full mt-7"
            >
              {submitting ? (
                <WarmSpinner className="w-5 h-5" />
              ) : mode === 'signup' ? 'Open my ledger' : 'Sign in'}
            </button>
          </form>

          <div className="mt-7 text-center text-sm text-walnut-600 dark:text-cream-100/70">
            {mode === 'signup' ? (
              <>Already keeping books?{' '}
                <button onClick={() => setMode('login')} className="text-walnut-900 dark:text-amber-300 font-medium underline underline-offset-4">
                  Sign in
                </button>
              </>
            ) : (
              <>New around here?{' '}
                <button onClick={() => setMode('signup')} className="text-walnut-900 dark:text-amber-300 font-medium underline underline-offset-4">
                  Open a ledger
                </button>
              </>
            )}
          </div>
        </motion.div>
      </main>
    </div>
  )
}

function FieldError({ msg }: { msg?: string }) {
  return (
    <AnimatePresence>
      {msg && (
        <motion.p
          initial={{ opacity: 0, y: -4, height: 0 }}
          animate={{ opacity: 1, y: 0, height: 'auto' }}
          exit={{ opacity: 0, y: -4, height: 0 }}
          className="text-xs text-terracotta-500 mt-1.5 ml-1"
        >
          {msg}
        </motion.p>
      )}
    </AnimatePresence>
  )
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.56c2.08-1.92 3.28-4.74 3.28-8.1z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.77c-.99.66-2.25 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.85A11 11 0 0 0 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.1A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.43.34-2.1V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.85z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A11 11 0 0 0 2.18 7.05L5.84 9.9C6.71 7.31 9.14 5.38 12 5.38z"/>
    </svg>
  )
}
