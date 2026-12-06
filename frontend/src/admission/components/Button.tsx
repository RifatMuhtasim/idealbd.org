import type { ButtonHTMLAttributes, ReactNode } from 'react'
import Spinner from './Spinner'

type Variant = 'primary' | 'success' | 'secondary' | 'ghost'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  loading?: boolean
  icon?: ReactNode
  block?: boolean
}

const VARIANTS: Record<Variant, string> = {
  primary:
    'bg-coral text-white shadow-lg shadow-coral/30 hover:-translate-y-0.5 hover:shadow-xl disabled:bg-coral/60 disabled:shadow-none',
  success:
    'bg-leaf text-white shadow-lg shadow-leaf/30 hover:-translate-y-0.5 hover:shadow-xl disabled:bg-leaf/60 disabled:shadow-none',
  secondary: 'border-2 border-ink/15 bg-white text-ink hover:border-brand hover:text-brand-dark disabled:opacity-60',
  ghost: 'text-brand-dark hover:bg-brand/10 disabled:opacity-60',
}

/** Large, rounded button. Minimum 48px tall for comfortable tapping. */
export default function Button({
  variant = 'primary',
  loading = false,
  icon,
  block = false,
  className = '',
  children,
  disabled,
  type = 'button',
  ...rest
}: Props) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-bold transition focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:translate-y-0 ${VARIANTS[variant]} ${block ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {loading ? <Spinner /> : icon}
      {children}
    </button>
  )
}
