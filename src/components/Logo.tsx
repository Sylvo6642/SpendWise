interface LogoProps {
  className?: string
  size?: number
}

export function Logo({ className, size = 28 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="lg-spine" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.95" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      {/* ledger spine */}
      <rect x="14" y="10" width="36" height="44" rx="4" fill="none" stroke="currentColor" strokeWidth="2.6"/>
      <path d="M14 18 H50" stroke="currentColor" strokeWidth="1.4" opacity="0.5" />
      {/* ruled lines */}
      <path d="M20 28 H40 M20 34 H36 M20 40 H32" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" opacity="0.85"/>
      {/* coin */}
      <circle cx="44" cy="44" r="7" fill="#c46844"/>
      <text x="44" y="47.5" textAnchor="middle" fontFamily="Fraunces, serif" fontWeight="700" fontSize="9" fill="#fbf7f0">$</text>
    </svg>
  )
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={className}>
      <span className="font-display font-medium tracking-tight">Spend</span>
      <span className="font-display italic font-light tracking-tight">wise</span>
    </span>
  )
}
