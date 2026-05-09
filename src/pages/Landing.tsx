import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Logo, Wordmark } from '../components/Logo'
import { HeroIllustration } from '../components/illustrations'
import { ThemeToggle } from '../components/ThemeToggle'

const EASE = [0.22, 1, 0.36, 1] as const

function fadeUpProps(i: number) {
  return {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: 0.1 + i * 0.08, duration: 0.7, ease: EASE },
  } as const
}

export function Landing() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* warm gradient wash */}
      <div
        className="absolute inset-0 -z-10 dark:opacity-90"
        style={{
          background:
            'radial-gradient(1200px 600px at 85% -10%, rgba(244,212,136,0.55), transparent 60%),' +
            'radial-gradient(900px 500px at -10% 110%, rgba(220,152,118,0.35), transparent 60%),' +
            'linear-gradient(180deg, #fbf7f0 0%, #f6efe1 100%)',
        }}
      />
      <div
        className="absolute inset-0 -z-10 hidden dark:block"
        style={{
          background:
            'radial-gradient(1100px 600px at 85% -10%, rgba(194,133,27,0.18), transparent 60%),' +
            'radial-gradient(800px 500px at -10% 110%, rgba(196,104,68,0.12), transparent 60%),' +
            'linear-gradient(180deg, #15100b 0%, #1d1610 100%)',
        }}
      />

      {/* Nav */}
      <header className="relative max-w-7xl mx-auto px-6 sm:px-10 py-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 text-walnut-900 dark:text-cream-50">
          <Logo size={30} />
          <Wordmark className="text-2xl" />
        </Link>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link to="/auth?mode=login" className="btn-ghost hidden sm:inline-flex">Log in</Link>
          <Link to="/auth?mode=signup" className="btn-primary text-sm">Get started</Link>
        </div>
      </header>

      {/* Hero */}
      <main className="relative max-w-7xl mx-auto px-6 sm:px-10 pt-8 sm:pt-16 pb-24 grid lg:grid-cols-[1.05fr_1fr] gap-12 items-center">
        <div>
          {/* tag chip */}
          <motion.div
            {...fadeUpProps(0)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full
                       bg-cream-100/90 dark:bg-ink-800/80 border border-walnut-700/10 dark:border-cream-50/10
                       text-walnut-700 dark:text-cream-100 text-xs tracking-wider uppercase font-medium"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-terracotta-500 animate-pulse-glow" />
            Personal expense ledger · Est. 2026
          </motion.div>

          <motion.h1
            {...fadeUpProps(1)}
            className="mt-6 font-display text-walnut-900 dark:text-cream-50 leading-[1.02]"
          >
            <span className="block text-5xl sm:text-6xl lg:text-7xl font-medium tracking-tight">
              A quieter way
            </span>
            <span className="block text-5xl sm:text-6xl lg:text-7xl font-light italic tracking-tight">
              to keep&nbsp;
              <span className="relative inline-block">
                <span className="relative z-10">your books.</span>
                <motion.svg
                  className="absolute left-0 bottom-1 w-full h-3 text-amber-300"
                  viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1.2, duration: 0.8, ease: 'easeOut' }}
                >
                  <motion.path
                    d="M2 8 Q 50 2, 100 6 T 198 5"
                    fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"
                  />
                </motion.svg>
              </span>
            </span>
          </motion.h1>

          <motion.p
            {...fadeUpProps(2)}
            className="mt-7 max-w-lg text-lg text-walnut-700 dark:text-cream-100/85 leading-relaxed"
          >
            Spendwise is an unhurried, beautifully crafted expense tracker — for people who would rather
            <em className="font-display italic text-walnut-900 dark:text-amber-200"> understand </em>
            their spending than be alarmed by it.
          </motion.p>

          <motion.div
            {...fadeUpProps(3)}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link to="/auth?mode=signup" className="btn-primary text-base">
              Start your ledger
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link
              to="/auth?mode=login"
              className="btn-ghost text-base underline-offset-4 hover:underline"
            >
              I already have an account
            </Link>
          </motion.div>

          {/* small features row */}
          <motion.div
            {...fadeUpProps(4)}
            className="mt-14 grid grid-cols-3 gap-6 max-w-md"
          >
            {[
              { n: '5', l: 'Currencies' },
              { n: '∞', l: 'Categories' },
              { n: '0', l: 'Ads. Ever.' },
            ].map((f) => (
              <div key={f.l}>
                <div className="display-num text-3xl text-walnut-900 dark:text-cream-50">{f.n}</div>
                <div className="text-xs uppercase tracking-[0.18em] text-walnut-500 dark:text-walnut-300 mt-1">
                  {f.l}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
          className="relative"
        >
          <HeroIllustration className="w-full h-auto drop-shadow-[0_30px_40px_rgba(36,26,18,0.15)]" />
          {/* hand-written caption */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.6 }}
            className="absolute -bottom-2 right-4 sm:right-12 -rotate-3 font-display italic text-amber-700 dark:text-amber-300 text-lg"
          >
            "kept honest, by you."
          </motion.div>
        </motion.div>
      </main>

      {/* Footer ribbon */}
      <footer className="relative border-t border-walnut-700/10 dark:border-cream-50/10 py-6">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex flex-wrap items-center justify-between gap-3 text-xs uppercase tracking-[0.2em] text-walnut-500 dark:text-walnut-300">
          <span>Spendwise · {new Date().getFullYear()}</span>
          <span className="hidden sm:inline">Quiet money · Honest numbers</span>
          <span className="font-display italic normal-case tracking-normal text-sm">made with patience</span>
        </div>
      </footer>
    </div>
  )
}
