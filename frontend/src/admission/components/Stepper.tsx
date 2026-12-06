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
      <p className="mb-2 text-sm font-bold text-ink/60" aria-hidden>
        {fill(t.admissionFlow.stepProgress, {
          current: formatNumber(index + 1, lang),
          total: formatNumber(STEPS.length, lang),
        })}
        <span className="mx-1.5">·</span>
        <span className="text-brand-dark">{labels[index]}</span>
      </p>
      <div className="h-2.5 overflow-hidden rounded-full bg-ink/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-sun via-coral to-brand transition-[width] duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <ol className="mt-3 hidden justify-between sm:flex">
        {STEPS.map((step, i) => (
          <li
            key={step}
            aria-current={i === index ? 'step' : undefined}
            className={`flex items-center gap-1.5 text-xs font-bold ${i <= index ? 'text-ink' : 'text-ink/40'}`}
          >
            <span
              className={`grid h-6 w-6 place-items-center rounded-full text-[0.7rem] ${
                i < index ? 'bg-leaf text-white' : i === index ? 'bg-brand-dark text-white' : 'bg-ink/10'
              }`}
            >
              {i < index ? '✓' : formatNumber(i + 1, lang)}
            </span>
            {labels[i]}
          </li>
        ))}
      </ol>
    </nav>
  )
}
