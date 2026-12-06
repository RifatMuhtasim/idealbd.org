import { CircleAlert, Info } from 'lucide-react'
import type { ReactNode } from 'react'

type Props = {
  tone?: 'error' | 'info'
  children: ReactNode
  action?: ReactNode
}

/** Inline banner for errors (announced) and info (polite). */
export default function Notice({ tone = 'error', children, action }: Props) {
  const styles = tone === 'error' ? 'bg-danger/5 ring-danger/30' : 'bg-brand-50 ring-brand-200'
  const Icon = tone === 'error' ? CircleAlert : Info
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`flex flex-col gap-3 rounded-xl p-4 text-ink ring-1 sm:flex-row sm:items-center sm:justify-between ${styles}`}
    >
      <p className="flex items-start gap-2 font-semibold">
        <Icon aria-hidden className={`mt-0.5 h-5 w-5 shrink-0 ${tone === 'error' ? 'text-danger' : 'text-brand-700'}`} />
        <span>{children}</span>
      </p>
      {action}
    </div>
  )
}
