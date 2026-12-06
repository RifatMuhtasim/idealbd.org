import { Check, CircleAlert } from 'lucide-react'
import type { ClassId } from '../../../shared/classes'
import { cx } from '../../components/ui/cx'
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
  const { t, lang } = useLang()
  const s = t.admissionFlow.student

  return (
    <fieldset aria-describedby={error ? `${legendId}-error` : undefined} className="space-y-2">
      <legend id={legendId} className="mb-2 font-semibold text-ink">
        {s.classLabel}
      </legend>
      {/* Bangla labels like "প্রথম শ্রেণি" are long, so phones get one card per row in Bangla. */}
      <div className={cx('grid gap-3 sm:grid-cols-3 lg:grid-cols-4', lang === 'bn' ? 'grid-cols-1' : 'grid-cols-2')}>
        {CLASSES.map((c, i) => {
          const label = t.admissionFlow.classes[c.id]
          const checked = value === c.id
          const Icon = c.icon
          return (
            <label key={c.id} className="group relative cursor-pointer">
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
                className={cx(
                  'relative flex h-full min-h-16 gap-3 rounded-2xl bg-white p-3 ring-1 transition',
                  // Bangla phones: one row per class (icon, then label). Otherwise: icon above the label.
                  lang === 'bn' ? 'items-center pr-11 sm:flex-col sm:items-start sm:pr-3' : 'flex-col items-start',
                  'peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-500',
                  checked ? 'shadow-sm ring-2 ring-brand-500' : error ? 'ring-danger/50' : 'ring-brand-200 group-hover:ring-brand-400',
                )}
              >
                <span aria-hidden className={cx('grid h-11 w-11 shrink-0 place-items-center rounded-xl text-brand-800', c.tint)}>
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span className="min-w-0">
                  <span className="block font-display leading-tight font-bold whitespace-nowrap text-ink">{label.label}</span>
                  <span className="block text-sm whitespace-nowrap text-ink/70">{label.age}</span>
                </span>
                <span
                  aria-hidden
                  className={cx(
                    'absolute right-3 grid h-6 w-6 place-items-center rounded-full transition',
                    lang === 'bn' ? 'top-1/2 -translate-y-1/2 sm:top-3 sm:translate-y-0' : 'top-3',
                    checked ? 'bg-brand-700 text-white' : 'ring-1 ring-brand-300',
                  )}
                >
                  {checked && <Check className="h-4 w-4" strokeWidth={2.5} />}
                </span>
              </span>
            </label>
          )
        })}
      </div>
      {error && (
        <p id={`${legendId}-error`} role="alert" className="flex items-start gap-1.5 text-sm font-semibold text-danger">
          <CircleAlert aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
          {error}
        </p>
      )}
    </fieldset>
  )
}
