import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router'
import { cx } from './cx'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'light'
export type ButtonSize = 'sm' | 'md' | 'lg'

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-brand-700 text-white shadow-sm hover:bg-brand-800',
  secondary: 'border border-brand-300 bg-white text-brand-800 hover:border-brand-500 hover:bg-brand-50',
  ghost: 'text-brand-800 hover:bg-brand-50',
  /** For dark sections. */
  light: 'bg-white text-brand-900 hover:bg-brand-100',
}

const SIZES: Record<ButtonSize, string> = {
  sm: 'min-h-11 px-4 text-sm',
  md: 'min-h-12 px-6',
  lg: 'min-h-14 px-7 text-lg',
}

function buttonClass(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', block = false, className?: string, wrap = false) {
  // A caller that passes `hidden …:inline-flex` controls display itself.
  const display = className?.split(/\s+/).includes('hidden') ? '' : 'inline-flex'
  return cx(
    display,
    'items-center justify-center gap-2 rounded-xl font-semibold transition-colors',
    // Long labels (mostly Bangla) may wrap on narrow phones instead of pushing the page wider.
    wrap ? 'py-2 text-center' : 'whitespace-nowrap',
    'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
    'disabled:cursor-not-allowed disabled:opacity-60',
    VARIANTS[variant],
    SIZES[size],
    block && 'w-full',
    className,
  )
}

type CommonProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  block?: boolean
  /** Let the label wrap onto two lines on narrow screens. */
  wrap?: boolean
  icon?: ReactNode
  className?: string
  children: ReactNode
}

export function Button({
  variant,
  size,
  block,
  wrap,
  icon,
  className,
  children,
  type = 'button',
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={buttonClass(variant, size, block, className, wrap)} {...rest}>
      {icon}
      {children}
    </button>
  )
}

type LinkProps = CommonProps & {
  /** Internal paths ("/admission", "/#about") use the router; anything else is a plain link. */
  to: string
  /** Opens in a new tab with rel=noopener (for external sites). */
  external?: boolean
  ariaLabel?: string
}

export function ButtonLink({ to, external, ariaLabel, variant, size, block, wrap, icon, className, children }: LinkProps) {
  const cls = buttonClass(variant, size, block, className, wrap)
  if (to.startsWith('/') && !external) {
    return (
      <Link to={to} className={cls} aria-label={ariaLabel}>
        {icon}
        {children}
      </Link>
    )
  }
  return (
    <a
      href={to}
      className={cls}
      aria-label={ariaLabel}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {icon}
      {children}
    </a>
  )
}
