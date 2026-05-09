import { motion } from 'framer-motion'

/* ---------- Empty receipts (used for empty expenses list) ---------- */
export function ReceiptEmptyIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 200" className={className} role="img" aria-label="No expenses yet">
      <defs>
        <linearGradient id="paper" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fbf7f0" />
          <stop offset="1" stopColor="#f6efe1" />
        </linearGradient>
      </defs>
      {/* warm sun glow */}
      <circle cx="180" cy="40" r="34" fill="#fae9c0" opacity="0.7" />
      <circle cx="180" cy="40" r="20" fill="#f4d488" opacity="0.7" />

      {/* back receipt */}
      <motion.g
        initial={{ y: 6, rotate: -6 }}
        animate={{ y: 0, rotate: -8 }}
        transition={{ duration: 4, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
        style={{ transformOrigin: '90px 110px' }}
      >
        <path d="M55 60 H120 V158 l-10 -8 -10 8 -10 -8 -10 8 -10 -8 -10 8 -5 -4 z"
              fill="url(#paper)" stroke="#523c2a" strokeWidth="1.6" strokeLinejoin="round"/>
        <path d="M65 78 H110 M65 88 H100 M65 98 H105 M65 110 H92" stroke="#86694e" strokeWidth="1.4" strokeLinecap="round" opacity="0.6"/>
        <path d="M65 128 H110" stroke="#c2851b" strokeWidth="1.6" strokeLinecap="round"/>
      </motion.g>

      {/* front receipt */}
      <motion.g
        initial={{ y: -3, rotate: 6 }}
        animate={{ y: 3, rotate: 8 }}
        transition={{ duration: 4, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: 0.6 }}
        style={{ transformOrigin: '150px 110px' }}
      >
        <path d="M115 50 H180 V160 l-9 -7 -9 7 -9 -7 -9 7 -9 -7 -9 7 -6 -4 z"
              fill="#fbf7f0" stroke="#3a2a1d" strokeWidth="1.8" strokeLinejoin="round"/>
        <circle cx="148" cy="72" r="8" fill="#dc9876"/>
        <text x="148" y="76" textAnchor="middle" fontFamily="Fraunces" fontSize="10" fontWeight="700" fill="#fbf7f0">$</text>
        <path d="M125 92 H170 M125 102 H160 M125 112 H165 M125 122 H155" stroke="#523c2a" strokeWidth="1.4" strokeLinecap="round" opacity="0.55"/>
        <path d="M125 138 H170" stroke="#c2851b" strokeWidth="2" strokeLinecap="round"/>
      </motion.g>

      {/* tiny coin */}
      <motion.circle
        cx="40" cy="160" r="6" fill="#c2851b"
        initial={{ y: 0 }}
        animate={{ y: [-2, 2, -2] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  )
}

/* ---------- Empty categories ---------- */
export function CategoriesEmptyIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 180" className={className} aria-hidden="true">
      <circle cx="120" cy="80" r="60" fill="#fae9c0" opacity="0.45" />
      <motion.g
        initial={{ rotate: 0 }}
        animate={{ rotate: 6 }}
        transition={{ duration: 4, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
        style={{ transformOrigin: '120px 90px' }}
      >
        <rect x="74" y="56" width="40" height="52" rx="6" fill="#fbf7f0" stroke="#3a2a1d" strokeWidth="1.8"/>
        <text x="94" y="86" textAnchor="middle" fontSize="22">🍔</text>
      </motion.g>
      <motion.g
        initial={{ rotate: 0 }}
        animate={{ rotate: -6 }}
        transition={{ duration: 4, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: 0.3 }}
        style={{ transformOrigin: '160px 90px' }}
      >
        <rect x="126" y="62" width="40" height="52" rx="6" fill="#fbf7f0" stroke="#3a2a1d" strokeWidth="1.8"/>
        <text x="146" y="92" textAnchor="middle" fontSize="22">🛍️</text>
      </motion.g>
      <path d="M40 150 H200" stroke="#86694e" strokeWidth="1.4" strokeDasharray="3 4" opacity="0.5"/>
    </svg>
  )
}

/* ---------- Hero illustration for landing ---------- */
export function HeroIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 360" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fae9c0" />
          <stop offset="80%" stopColor="#fae9c0" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* warm sun */}
      <circle cx="370" cy="100" r="120" fill="url(#sun)" />
      <circle cx="370" cy="100" r="36" fill="#f4d488" />
      <circle cx="370" cy="100" r="22" fill="#dfa12c" />

      {/* horizon line */}
      <path d="M0 280 H480" stroke="#86694e" strokeWidth="1.2" strokeDasharray="2 6" opacity="0.4"/>

      {/* leaves */}
      <motion.path
        d="M40 270 q40 -50 100 -40 q -10 50 -100 40 z"
        fill="#a8b58a"
        initial={{ rotate: -2 }}
        animate={{ rotate: 2 }}
        transition={{ duration: 5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
        style={{ transformOrigin: '90px 270px' }}
      />

      {/* ledger book */}
      <motion.g
        initial={{ y: 4 }}
        animate={{ y: -4 }}
        transition={{ duration: 4.5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
      >
        <rect x="120" y="120" width="200" height="160" rx="8" fill="#fbf7f0" stroke="#3a2a1d" strokeWidth="2.5"/>
        <path d="M220 120 V280" stroke="#3a2a1d" strokeWidth="2"/>
        <path d="M140 150 H205 M140 165 H200 M140 180 H195 M140 200 H205 M140 215 H190 M140 240 H205"
              stroke="#86694e" strokeWidth="1.4" strokeLinecap="round" opacity="0.7"/>
        <path d="M235 150 H305 M235 165 H290 M235 180 H300 M235 200 H285 M235 215 H295 M235 240 H280"
              stroke="#86694e" strokeWidth="1.4" strokeLinecap="round" opacity="0.7"/>
        <path d="M140 195 H210 M235 195 H310" stroke="#c2851b" strokeWidth="1.4"/>
        <text x="160" y="265" fontFamily="Fraunces" fontSize="14" fontWeight="600" fill="#523c2a">Total</text>
        <text x="270" y="265" fontFamily="Fraunces" fontSize="14" fontWeight="700" fill="#c2851b">₹ 12,450</text>
      </motion.g>

      {/* floating coin */}
      <motion.g
        initial={{ y: 0, rotate: -5 }}
        animate={{ y: -10, rotate: 5 }}
        transition={{ duration: 3.6, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
      >
        <circle cx="80" cy="160" r="22" fill="#dfa12c" stroke="#724a0e" strokeWidth="2"/>
        <text x="80" y="167" textAnchor="middle" fontFamily="Fraunces" fontSize="20" fontWeight="700" fill="#fbf7f0">₹</text>
      </motion.g>

      {/* second coin */}
      <motion.g
        initial={{ y: 0, rotate: 6 }}
        animate={{ y: 10, rotate: -6 }}
        transition={{ duration: 4, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: 0.4 }}
      >
        <circle cx="380" cy="240" r="18" fill="#c46844" stroke="#8e4426" strokeWidth="2"/>
        <text x="380" y="246" textAnchor="middle" fontFamily="Fraunces" fontSize="16" fontWeight="700" fill="#fbf7f0">$</text>
      </motion.g>

      {/* pencil */}
      <g transform="translate(280 90) rotate(35)">
        <rect x="0" y="0" width="80" height="10" rx="2" fill="#dfa12c" stroke="#724a0e" strokeWidth="1.5"/>
        <path d="M80 0 L92 5 L80 10 z" fill="#523c2a"/>
        <rect x="0" y="0" width="14" height="10" fill="#c46844" stroke="#724a0e" strokeWidth="1.5"/>
      </g>
    </svg>
  )
}

/* ---------- Generic warm spinner (for inline loading) ---------- */
export function WarmSpinner({ className }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className={className}
      animate={{ rotate: 360 }}
      transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" opacity="0.2" fill="none" />
      <path d="M21 12 a9 9 0 0 0 -9 -9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </motion.svg>
  )
}
