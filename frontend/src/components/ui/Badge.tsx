import type { ReactNode } from 'react'
import { cx } from './cx'

type Props = {
  tone?: 'accent' | 'brand' | 'dark'
  className?: string
  children: ReactNode
}

const TONES = {
  accent: 'bg-accent-50 text-accent-800 ring-accent/40',
  brand: 'bg-brand-50 text-brand-800 ring-brand-200',
  dark: 'bg-white/10 text-white ring-white/20',
}

/** Small pill label, e.g. "Admissions open". */
export default function Badge({ tone = 'accent', className, children }: Props) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold ring-1',
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
