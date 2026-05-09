import type { CurrencyCode } from '../types/database'

export const CURRENCIES: { code: CurrencyCode; symbol: string; label: string }[] = [
  { code: 'INR', symbol: '₹',   label: 'Indian Rupee' },
  { code: 'USD', symbol: '$',   label: 'US Dollar' },
  { code: 'EUR', symbol: '€',   label: 'Euro' },
  { code: 'GBP', symbol: '£',   label: 'British Pound' },
  { code: 'AED', symbol: 'د.إ', label: 'UAE Dirham' },
]

export function symbolFor(code: CurrencyCode): string {
  return CURRENCIES.find((c) => c.code === code)?.symbol ?? code
}

export function formatMoney(value: number, code: CurrencyCode, opts: { compact?: boolean } = {}) {
  const symbol = symbolFor(code)
  const v = Math.abs(value)
  if (opts.compact && v >= 1000) {
    if (v >= 1_00_00_000) return `${symbol}${(v / 1_00_00_000).toFixed(1)}Cr`
    if (v >= 1_00_000)    return `${symbol}${(v / 1_00_000).toFixed(1)}L`
    if (v >= 1000)        return `${symbol}${(v / 1000).toFixed(1)}k`
  }
  return `${symbol}${v.toLocaleString(undefined, {
    minimumFractionDigits: v % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`
}
