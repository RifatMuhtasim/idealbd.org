import type { ReactNode } from 'react'

type Props = {
  tone?: 'error' | 'info'
  children: ReactNode
  action?: ReactNode
}

/** Inline banner for errors (announced) and info (polite). */
export default function Notice({ tone = 'error', children, action }: Props) {
  const styles = tone === 'error' ? 'bg-coral/10 text-ink ring-coral/30' : 'bg-sky/10 text-ink ring-sky/30'
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`flex flex-col gap-3 rounded-2xl p-4 ring-1 sm:flex-row sm:items-center sm:justify-between ${styles}`}
    >
      <p className="flex items-start gap-2 font-semibold">
        <span aria-hidden>{tone === 'error' ? '⚠️' : 'ℹ️'}</span>
        <span>{children}</span>
      </p>
      {action}
    </div>
  )
}
