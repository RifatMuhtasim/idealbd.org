import { ArrowLeft, ArrowUp, Hand, Smartphone, Sparkles, Timer } from 'lucide-react'
import { useEffect, useState } from 'react'
import { formatNumber } from '../../format'
import { useLang } from '../../lang-context'
import Button from '../components/Button'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useStepFocus } from '../hooks/useStepFocus'
import { useAdmission } from '../state/admission-context'

const TIP_ICONS = [Timer, Hand, ArrowUp]

/** Step 2: ask the parent to hand the phone over, then a 3-2-1 countdown. */
export default function HandoffStep() {
  const { dispatch } = useAdmission()
  const { t, lang } = useLang()
  const h = t.admissionFlow.handoff
  const headingRef = useStepFocus()
  const reducedMotion = useReducedMotion()
  const [count, setCount] = useState<number | null>(null)

  useEffect(() => {
    if (count === null) return
    const id = setTimeout(
      () => (count === 0 ? dispatch({ type: 'step/set', step: 'test' }) : setCount(count - 1)),
      count === 0 ? 500 : 850,
    )
    return () => clearTimeout(id)
  }, [count, dispatch])

  if (count !== null) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center" role="status" aria-live="assertive">
        <span
          key={count}
          className={`grid h-48 w-48 place-items-center rounded-full bg-brand-700 font-display text-8xl font-extrabold text-white shadow-2xl ring-8 ring-accent/60 ${
            reducedMotion ? '' : 'animate-count'
          }`}
        >
          {count === 0 ? h.go : formatNumber(count, lang)}
        </span>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative mb-6 mt-2" aria-hidden>
        <div className="grid h-32 w-32 place-items-center rounded-[2rem] bg-white text-brand-700 shadow-lg ring-1 ring-brand-200 motion-safe:animate-float">
          <Smartphone className="h-16 w-16" strokeWidth={1.5} />
        </div>
        <span className="absolute -right-5 -bottom-3 grid h-12 w-12 place-items-center rounded-2xl bg-accent-50 text-accent-800 ring-1 ring-accent/40">
          <Hand className="h-6 w-6" />
        </span>
        <span className="absolute -top-3 -left-4 text-accent">
          <Sparkles className="h-8 w-8" />
        </span>
      </div>

      <h1 ref={headingRef} tabIndex={-1} className="font-display text-3xl leading-tight font-extrabold text-ink outline-none sm:text-4xl">
        {h.title}
      </h1>
      <p className="mt-3 max-w-md text-lg text-ink/70">{h.text}</p>

      <ul className="mt-6 flex flex-wrap justify-center gap-2">
        {h.tips.map((tip, i) => (
          <li key={tip} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold ring-1 ring-brand-200">
            {(() => {
              const Icon = TIP_ICONS[i] ?? Timer
              return <Icon aria-hidden className="h-4 w-4 text-brand-700" />
            })()}
            {tip}
          </li>
        ))}
      </ul>

      <Button
        variant="success"
        onClick={() => {
          window.scrollTo({ top: 0 })
          setCount(3)
        }} className="mt-10 min-h-20 w-full max-w-sm font-display text-2xl">
        {h.ready}
      </Button>
      <button
        type="button"
        onClick={() => dispatch({ type: 'step/set', step: 'student' })}
        className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-xl px-5 font-semibold text-brand-800 hover:bg-white focus-visible:outline-3 focus-visible:outline-brand-500"
      >
        <ArrowLeft aria-hidden className="h-4 w-4" />
        {h.back}
      </button>
    </div>
  )
}
