/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        cream: {
          50: '#fbf7f0',
          100: '#f6efe1',
          200: '#ede1c8',
          300: '#e0cda4',
        },
        walnut: {
          900: '#241a12',
          800: '#3a2a1d',
          700: '#523c2a',
          600: '#6b513a',
          500: '#86694e',
          400: '#a18a72',
          300: '#bca896',
        },
        amber: {
          50: '#fdf6e6',
          100: '#fae9c0',
          200: '#f4d488',
          300: '#ecbb52',
          400: '#dfa12c',
          500: '#c2851b',
          600: '#9a6612',
          700: '#724a0e',
        },
        sage: {
          100: '#e3e8d7',
          300: '#a8b58a',
          500: '#7a8c5d',
          700: '#4f5e3b',
        },
        terracotta: {
          100: '#f4d9c8',
          300: '#dc9876',
          500: '#c46844',
          700: '#8e4426',
        },
        ink: {
          950: '#15100b',
          900: '#1d1610',
          800: '#272018',
          700: '#352c22',
          600: '#473a2c',
        },
      },
      boxShadow: {
        soft: '0 1px 2px rgba(36, 26, 18, 0.04), 0 4px 16px rgba(36, 26, 18, 0.06)',
        warm: '0 2px 4px rgba(194, 133, 27, 0.08), 0 12px 32px rgba(36, 26, 18, 0.10)',
        inset: 'inset 0 0 0 1px rgba(36, 26, 18, 0.06)',
      },
      backgroundImage: {
        'paper-grain':
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.55 0 0 0 0 0.40 0 0 0 0 0.20 0 0 0 0.10 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(196, 104, 68, 0.5)' },
          '50%': { boxShadow: '0 0 0 12px rgba(196, 104, 68, 0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out',
        shimmer: 'shimmer 1.6s linear infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
