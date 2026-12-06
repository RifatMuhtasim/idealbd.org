import { CircleAlert } from 'lucide-react'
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
      <label htmlFor={id} className="block font-semibold text-ink">
        {label}
        {optionalLabel && <span className="ml-1.5 text-sm font-normal text-ink/70">({optionalLabel})</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-sm text-ink/70">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="flex items-start gap-1.5 text-sm font-semibold text-danger">
          <CircleAlert aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  )
}
