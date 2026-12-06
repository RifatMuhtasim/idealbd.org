import type { ClassId } from '../../../shared/classes'
import { useLang } from '../../lang-context'
import { CLASSES } from '../config/classes'

type Props = {
  value: ClassId | null
  onChange: (id: ClassId) => void
  error?: string
  legendId: string
}

/** Seven large tappable class cards (native radios, so arrow keys and screen readers work). */
export default function ClassCards({ value, onChange, error, legendId }: Props) {
  const { t } = useLang()
  const s = t.admissionFlow.student

  return (
    <fieldset aria-describedby={error ? `${legendId}-error` : undefined} className="space-y-2">
      <legend id={legendId} className="mb-2 font-bold">
        {s.classLabel}
      </legend>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {CLASSES.map((c, i) => {
          const label = t.admissionFlow.classes[c.id]
          const checked = value === c.id
          return (
            <label
              key={c.id}
              className={`group relative cursor-pointer ${i === CLASSES.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}
            >
              <input
                id={`class-card-${i}`}
                type="radio"
                name="classId"
                value={c.id}
                checked={checked}
                onChange={() => onChange(c.id)}
                className="peer sr-only"
              />
              <span
                className={`flex min-h-24 items-center gap-3 rounded-3xl border-2 bg-white p-3 shadow-sm transition peer-focus-visible:ring-4 peer-focus-visible:ring-brand/40 group-hover:-translate-y-0.5 sm:flex-col sm:justify-center sm:text-center ${
                  checked ? 'border-brand bg-brand/5 shadow-md' : error ? 'border-coral/50' : 'border-ink/10'
                }`}
              >
                <span
                  aria-hidden
                  className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-2xl ${c.color} ${checked ? 'scale-110' : ''} transition`}
                >
                  {c.emoji}
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-lg leading-tight font-bold">{label.label}</span>
                  <span className="block text-sm text-ink/60">{label.age}</span>
                </span>
                {checked && (
                  <span aria-hidden className="absolute top-2 right-2 grid h-6 w-6 place-items-center rounded-full bg-brand-dark text-xs text-white">
                    ✓
                  </span>
                )}
              </span>
            </label>
          )
        })}
      </div>
      {error && (
        <p id={`${legendId}-error`} role="alert" className="flex items-start gap-1.5 text-sm font-semibold text-coral">
          <span aria-hidden>⚠️</span>
          {error}
        </p>
      )}
    </fieldset>
  )
}
