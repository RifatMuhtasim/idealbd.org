import { lazy, Suspense } from 'react'
import Stepper from './components/Stepper'
import { usePosterPolling } from './hooks/usePosterPolling'
import { AdmissionProvider } from './state/AdmissionProvider'
import { useAdmission } from './state/admission-context'
import HandoffStep from './steps/HandoffStep'
import StudentStep from './steps/StudentStep'

// Later steps load on demand so the first screen after scanning the QR code stays small.
const TestStep = lazy(() => import('./test/TestStep'))
const ResultStep = lazy(() => import('./steps/ResultStep'))
const ApplicationFormStep = lazy(() => import('./steps/ApplicationFormStep'))
const SuccessStep = lazy(() => import('./steps/SuccessStep'))

function StepSkeleton() {
  return (
    <div className="space-y-4" aria-hidden>
      <div className="skeleton h-10 w-2/3 animate-shimmer rounded-2xl" />
      <div className="skeleton h-5 w-full animate-shimmer rounded-xl" />
      <div className="skeleton h-48 w-full animate-shimmer rounded-3xl" />
    </div>
  )
}

function AdmissionFlow() {
  const { state } = useAdmission()
  const { step } = state
  // Keeps checking on the poster even while the parent fills in the form.
  usePosterPolling()

  return (
    <section className="relative overflow-x-clip">
      {/* playful background shapes */}
      <div className="pointer-events-none absolute -top-16 -left-24 h-64 w-64 rounded-full bg-sun/30 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-24 h-72 w-72 rounded-full bg-brand/15 blur-3xl" />

      <div className="relative mx-auto min-h-[calc(100svh-4.5rem)] max-w-2xl px-4 pt-6 pb-[max(3rem,env(safe-area-inset-bottom))] sm:px-6">
        {step !== 'test' && <Stepper current={step} />}
        <Suspense fallback={<StepSkeleton />}>
          <div key={step} className="motion-safe:animate-fade-up">
            {step === 'student' && <StudentStep />}
            {step === 'handoff' && <HandoffStep />}
            {step === 'test' && <TestStep />}
            {step === 'result' && <ResultStep />}
            {step === 'form' && <ApplicationFormStep />}
            {step === 'success' && <SuccessStep />}
          </div>
        </Suspense>
      </div>
    </section>
  )
}

/** /admission: the QR-code admission flow (6 steps, state kept in sessionStorage). */
export default function AdmissionPage() {
  return (
    <AdmissionProvider>
      <AdmissionFlow />
    </AdmissionProvider>
  )
}
