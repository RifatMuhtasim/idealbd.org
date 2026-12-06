import { Check } from 'lucide-react'
import { formatNumber } from '../../format'
import { useLang } from '../../lang-context'
import { fill } from '../lib/text'
import { STEPS, type StepId } from '../state/types'

/** Progress indicator: a bar plus labelled dots (labels shown on wider screens). */
export default function Stepper({ current }: { current: StepId }) {
  const { t, lang } = useLang()
  const labels = t.admissionFlow.steps
  const index = STEPS.indexOf(current)
  const progress = ((index + 1) / STEPS.length) * 100

  return (
    <nav aria-label={fill(t.admissionFlow.stepProgress, { current: index + 1, total: STEPS.length })} className="mb-6">
      <p className="mb-2 text-sm font-semibold text-ink/70" aria-hidden>
        {fill(t.admissionFlow.stepProgress, {
          current: formatNumber(index + 1, lang),
          total: formatNumber(STEPS.length, lang),
        })}
        <span className="mx-1.5">·</span>
        <span className="text-brand-700">{labels[index]}</span>
      </p>
      <div className="h-2 overflow-hidden rounded-full bg-brand-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-700 transition-[width] duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <ol className="mt-3 hidden justify-between sm:flex">
        {STEPS.map((step, i) => (
          <li
            key={step}
            aria-current={i === index ? 'step' : undefined}
            className={`flex items-center gap-1.5 text-xs font-semibold ${i <= index ? 'text-ink' : 'text-ink/70'}`}
          >
            <span
              className={`grid h-6 w-6 place-items-center rounded-full text-[0.7rem] ${
                i < index ? 'bg-leaf-700 text-white' : i === index ? 'bg-brand-700 text-white' : 'bg-brand-100 text-ink/70'
              }`}
            >
              {i < index ? <Check aria-hidden className="h-3.5 w-3.5" strokeWidth={3} /> : formatNumber(i + 1, lang)}
            </span>
            {labels[i]}
          </li>
        ))}
      </ol>
    </nav>
  )
}
