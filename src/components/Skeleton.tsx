import clsx from 'clsx'

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={clsx(
        'rounded-lg bg-gradient-to-r from-walnut-700/5 via-walnut-700/10 to-walnut-700/5',
        'dark:from-cream-50/5 dark:via-cream-50/10 dark:to-cream-50/5',
        'bg-[length:400px_100%] animate-shimmer',
        className,
      )}
    />
  )
}
