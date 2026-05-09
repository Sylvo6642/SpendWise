import { motion } from 'framer-motion'
import { useTheme } from '../providers/ThemeProvider'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const isDark = theme === 'dark'
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="relative h-9 w-16 rounded-full border border-walnut-700/15 dark:border-cream-50/15
                 bg-cream-100/70 dark:bg-ink-800/70 transition-colors duration-500"
    >
      <motion.div
        className="absolute top-1 left-1 h-7 w-7 rounded-full shadow-warm flex items-center justify-center
                   bg-cream-50 dark:bg-amber-300"
        animate={{ x: isDark ? 28 : 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      >
        {isDark ? (
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-ink-900" fill="currentColor">
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <circle cx="12" cy="12" r="4.2" fill="currentColor" />
            <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4" />
          </svg>
        )}
      </motion.div>
    </button>
  )
}
