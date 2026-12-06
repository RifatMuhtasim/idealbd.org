import { Check, Copy, House } from 'lucide-react'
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
        <span className="inline-grid h-20 w-20 place-items-center rounded-full bg-leaf-700 text-white shadow-lg" aria-hidden>
          <Check className="h-10 w-10" strokeWidth={2.5} />
        </span>
        <h1 ref={headingRef} tabIndex={-1} className="mt-5 font-display text-4xl font-extrabold text-ink outline-none">
          {s.title}
        </h1>
        <p className="mx-auto mt-3 max-w-md text-lg text-ink/70">{s.message}</p>
      </div>

      <div className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-brand-200">
        <p className="text-sm font-semibold text-ink/70">{s.refLabel}</p>
        {/* Reference numbers are Latin (IKS-2026-00012), so they always use the Latin display font. */}
        <p lang="en" className="mt-1 font-['Plus_Jakarta_Sans',sans-serif] text-3xl font-extrabold tracking-wider text-brand-700 select-all sm:text-4xl">
          {state.referenceNo}
        </p>
        <button
          type="button"
          onClick={() => void copy()}
          className="mt-3 inline-flex min-h-12 items-center gap-2 rounded-xl px-5 text-sm font-semibold text-brand-800 hover:bg-brand-50 focus-visible:outline-3 focus-visible:outline-brand-500"
          aria-live="polite"
        >
          {copied ? <Check aria-hidden className="h-4 w-4" /> : <Copy aria-hidden className="h-4 w-4" />}
          {copied ? s.copied : s.copy}
        </button>
        <p className="mt-2 text-sm text-ink/70">{s.keepRef}</p>
      </div>

      <ShareImages title={s.imagesTitle} />

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link
          to="/"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-700 px-6 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-brand-800 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
        >
          <House aria-hidden className="h-5 w-5" />
          {s.home}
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
