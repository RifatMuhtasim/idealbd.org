import { useState } from 'react'
import { Link } from 'react-router'
import { useLang } from '../../lang-context'
import Button from '../components/Button'
import Confetti from '../components/Confetti'
import { useStepFocus } from '../hooks/useStepFocus'
import { useAdmission } from '../state/admission-context'
import { clearState } from '../state/storage'
import ShareImages from './ShareImages'

/** Step 6: confirmation with the reference number, images again, and a way home. */
export default function SuccessStep() {
  const { state, dispatch } = useAdmission()
  const { t } = useLang()
  const s = t.admissionFlow.success
  const headingRef = useStepFocus()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    if (!state.referenceNo) return
    try {
      await navigator.clipboard.writeText(state.referenceNo)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard blocked: the number is still visible and selectable.
    }
  }

  return (
    <div className="space-y-6">
      <Confetti />
      <div className="text-center">
        <span className="inline-grid h-24 w-24 place-items-center rounded-full bg-leaf text-5xl text-white shadow-xl shadow-leaf/30" aria-hidden>
          ✓
        </span>
        <h1 ref={headingRef} tabIndex={-1} className="mt-5 font-display text-4xl font-extrabold outline-none">
          {s.title}
        </h1>
        <p className="mx-auto mt-3 max-w-md text-lg text-ink/70">{s.message}</p>
      </div>

      <div className="rounded-3xl bg-gradient-to-br from-sun to-coral p-1 shadow-lg">
        <div className="rounded-[1.4rem] bg-white p-6 text-center">
          <p className="text-sm font-bold text-ink/60">{s.refLabel}</p>
          <p className="mt-1 font-display text-3xl font-extrabold tracking-wider text-brand-dark select-all sm:text-4xl" style={{ fontFamily: '"Baloo 2", sans-serif' }}>
            {state.referenceNo}
          </p>
          <button
            type="button"
            onClick={() => void copy()}
            className="mt-3 min-h-12 rounded-full px-5 text-sm font-bold text-brand-dark hover:bg-brand/10"
            aria-live="polite"
          >
            {copied ? `✓ ${s.copied}` : `📋 ${s.copy}`}
          </button>
          <p className="mt-2 text-sm text-ink/60">{s.keepRef}</p>
        </div>
      </div>

      <ShareImages title={s.imagesTitle} />

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link
          to="/"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-coral px-6 py-3 font-bold text-white shadow-lg shadow-coral/30 transition hover:-translate-y-0.5"
        >
          🏠 {s.home}
        </Link>
        <Button
          variant="secondary"
          onClick={() => {
            clearState()
            dispatch({ type: 'reset' })
          }}
        >
          {s.startNew}
        </Button>
      </div>
    </div>
  )
}
