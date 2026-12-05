import type { ReactNode } from 'react'

type Props = {
  id: string
  label: string
  optionalLabel?: string
  hint?: string
  error?: string
  children: ReactNode
}

/** Label + control + hint + inline error, wired with aria-describedby. */
export default function Field({ id, label, optionalLabel, hint, error, children }: Props) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block font-bold">
        {label}
        {optionalLabel && <span className="ml-1.5 text-sm font-semibold text-ink/50">({optionalLabel})</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-sm text-ink/60">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="flex items-start gap-1.5 text-sm font-semibold text-coral">
          <span aria-hidden>⚠️</span>
          {error}
        </p>
      )}
    </div>
  )
}
