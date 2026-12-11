import { Search, X } from 'lucide-react'

type Props = {
  value: string
  onChange: (next: string) => void
}

export default function ApplicationSearch({ value, onChange }: Props) {
  return (
    <div className="relative flex-1">
      <label htmlFor="application-search" className="sr-only">
        Search applications
      </label>
      <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-brand-500">
        <Search aria-hidden className="h-4 w-4" />
      </span>
      <input
        id="application-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by student name, reference no., or phone..."
        className="h-11 w-full rounded-xl border border-brand-200 bg-white pr-10 pl-10 text-sm text-ink placeholder:text-brand-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute inset-y-0 right-1.5 my-auto flex h-8 w-8 items-center justify-center rounded-lg text-brand-500 hover:bg-brand-50 hover:text-ink"
        >
          <X aria-hidden className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}

