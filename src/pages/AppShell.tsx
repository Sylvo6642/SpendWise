import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Logo, Wordmark } from '../components/Logo'
import { ThemeToggle } from '../components/ThemeToggle'

const NAV = [
  { to: '/app', label: 'Ledger', icon: HomeIcon, end: true },
  { to: '/app/expenses', label: 'Expenses', icon: ListIcon },
  { to: '/app/categories', label: 'Categories', icon: GridIcon },
  { to: '/app/settings', label: 'Settings', icon: GearIcon },
]

export function AppShell() {
  const location = useLocation()
  return (
    <div className="min-h-screen relative">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(900px 500px at 90% -5%, rgba(244,212,136,0.35), transparent 60%),' +
            'radial-gradient(700px 400px at 0% 100%, rgba(220,152,118,0.18), transparent 65%),' +
            'linear-gradient(180deg, #fbf7f0 0%, #f6efe1 100%)',
        }}
      />
      <div
        className="absolute inset-0 -z-10 hidden dark:block"
        style={{
          background:
            'radial-gradient(900px 500px at 90% -5%, rgba(194,133,27,0.14), transparent 60%),' +
            'radial-gradient(700px 400px at 0% 100%, rgba(196,104,68,0.10), transparent 65%),' +
            'linear-gradient(180deg, #15100b 0%, #1d1610 100%)',
        }}
      />

      {/* Top bar */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-cream-50/70 dark:bg-ink-900/70 border-b border-walnut-700/10 dark:border-cream-50/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
          <NavLink to="/app" className="flex items-center gap-2 text-walnut-900 dark:text-cream-50">
            <Logo size={26} />
            <Wordmark className="text-xl hidden sm:inline" />
          </NavLink>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1 p-1 rounded-2xl border border-walnut-700/10 dark:border-cream-50/10 bg-cream-50/60 dark:bg-ink-800/60">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.end}
                className={({ isActive }) =>
                  [
                    'relative px-4 py-2 rounded-xl text-sm font-medium transition-colors',
                    isActive
                      ? 'text-walnut-900 dark:text-cream-50'
                      : 'text-walnut-600 dark:text-cream-100/70 hover:text-walnut-900 dark:hover:text-cream-50',
                  ].join(' ')
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="navpill"
                        className="absolute inset-0 rounded-xl bg-cream-100 dark:bg-ink-700 shadow-soft"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative flex items-center gap-2">
                      <n.icon className="w-4 h-4" />
                      {n.label}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-6 sm:py-10 pb-28 md:pb-10 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] as const }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 backdrop-blur-md bg-cream-50/85 dark:bg-ink-900/85 border-t border-walnut-700/10 dark:border-cream-50/10">
        <div className="max-w-md mx-auto grid grid-cols-4">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              className={({ isActive }) =>
                [
                  'flex flex-col items-center gap-0.5 py-3 text-[11px] uppercase tracking-wider',
                  isActive
                    ? 'text-walnut-900 dark:text-amber-300'
                    : 'text-walnut-500 dark:text-cream-100/60',
                ].join(' ')
              }
            >
              <n.icon className="w-5 h-5" />
              {n.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}

function HomeIcon(p: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H10v7H6a2 2 0 0 1-2-2v-9z"/>
    </svg>
  )
}
function ListIcon(p: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>
    </svg>
  )
}
function GridIcon(p: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/>
      <rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>
    </svg>
  )
}
function GearIcon(p: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className}>
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.11-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06A2 2 0 1 1 4.14 16.93l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1.03H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1.11 1.7 1.7 0 0 0-.34-1.87l-.06-.06A2 2 0 1 1 7.07 4.14l.06.06a1.7 1.7 0 0 0 1.87.34H9a1.7 1.7 0 0 0 1.03-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1.03 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87V9c.26.6.83 1.03 1.55 1.03H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1.03z"/>
    </svg>
  )
}
