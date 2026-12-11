import type { ReactNode } from 'react'

type Props = {
  label: string
  value: ReactNode
  mono?: boolean
}

export default function InfoRow({ label, value, mono = false }: Props) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-brand-100 py-3 last:border-b-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
      <dt className="text-xs font-semibold tracking-wide text-brand-700 uppercase sm:w-44 sm:shrink-0">
        {label}
      </dt>
      <dd className={`text-sm font-medium text-ink sm:text-right ${mono ? 'font-mono' : ''}`}>
        {value || '—'}
      </dd>
    </div>
  )
}

