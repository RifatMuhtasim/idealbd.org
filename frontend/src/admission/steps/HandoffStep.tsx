import { useEffect, useState } from 'react'
import { formatNumber } from '../../format'
import { useLang } from '../../lang-context'
import Button from '../components/Button'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useStepFocus } from '../hooks/useStepFocus'
import { useAdmission } from '../state/admission-context'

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
          className={`grid h-48 w-48 place-items-center rounded-full bg-gradient-to-br from-sun to-coral font-display text-8xl font-extrabold text-white shadow-2xl ${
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
        <div className="grid h-36 w-36 place-items-center rounded-[2.5rem] bg-sky text-7xl shadow-xl motion-safe:animate-float">
          📱
        </div>
        <span className="absolute -right-8 -bottom-2 text-5xl">🧒</span>
        <span className="absolute -top-3 -left-6 text-4xl">✨</span>
      </div>

      <h1 ref={headingRef} tabIndex={-1} className="font-display text-3xl leading-tight font-extrabold outline-none sm:text-4xl">
        {h.title}
      </h1>
      <p className="mt-3 max-w-md text-lg text-ink/70">{h.text}</p>

      <ul className="mt-6 flex flex-wrap justify-center gap-2">
        {h.tips.map((tip, i) => (
          <li key={tip} className="rounded-full bg-white px-4 py-2 text-sm font-bold shadow-sm ring-1 ring-ink/5">
            <span aria-hidden>{['⏱️', '👆', '⬆️'][i]} </span>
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
        {h.ready} 🎈
      </Button>
      <button
        type="button"
        onClick={() => dispatch({ type: 'step/set', step: 'student' })}
        className="mt-4 min-h-12 rounded-full px-5 font-semibold text-brand-dark hover:underline"
      >
        ← {h.back}
      </button>
    </div>
  )
}
