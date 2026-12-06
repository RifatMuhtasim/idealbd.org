import { ArrowRight, School, Trophy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { firstNameOf } from '../../../shared/roadmapTemplate'
import { useLang } from '../../lang-context'
import { api } from '../api'
import Button from '../components/Button'
import Confetti from '../components/Confetti'
import StepHeader from '../components/StepHeader'
import { useStepFocus } from '../hooks/useStepFocus'
import { fetchRoadmap, startPoster } from '../lib/jobs'
import { fill } from '../lib/text'
import { useAdmission } from '../state/admission-context'
import PosterCard from './PosterCard'
import RoadmapCard from './RoadmapCard'
import ShareImages from './ShareImages'
import StrengthsSummary from './StrengthsSummary'

/**
 * Saves the results, then starts the roadmap and the poster in parallel.
 * Also resumes after a refresh (a lost roadmap request is restarted; polling resumes on its own).
 */
function useResultJobs() {
  const { state, dispatch } = useAdmission()
  const { lang } = useLang()
  const ran = useRef(false)

  useEffect(() => {
    if (ran.current) return
    const { applicationId, results, student } = state
    if (!applicationId || !results || !student) return
    ran.current = true

    const needRoadmap = state.roadmap.status !== 'ready'
    // POST /api/poster is idempotent, so restarting after a refresh is safe.
    const needPoster = !!state.photoUrl && state.poster.status === 'none'
    const fallback = { classId: student.classId, firstName: firstNameOf(student.name), results: results.skills, lang }

    void (async () => {
      if (!state.jobsStarted) {
        // Best effort: the roadmap still falls back to the template if this fails.
        await api.saveResults(applicationId, results).catch(() => undefined)
        dispatch({ type: 'jobs/started' })
      }
      await Promise.all([
        needRoadmap ? fetchRoadmap(dispatch, applicationId, lang, fallback) : null,
        needPoster ? startPoster(dispatch, applicationId) : null,
      ])
    })()
    // Runs once per visit to this step; the ref guards StrictMode's double effect.
  }, [state, dispatch, lang])
}

function KidCelebration({ onContinue }: { onContinue: () => void }) {
  const { t } = useLang()
  const r = t.admissionFlow.result
  const headingRef = useStepFocus()
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <Confetti />
      <span
        className="grid h-28 w-28 place-items-center rounded-full bg-accent-50 text-accent-800 ring-8 ring-accent/30 motion-safe:animate-float"
        aria-hidden
      >
        <Trophy className="h-14 w-14" strokeWidth={1.5} />
      </span>
      <h1 ref={headingRef} tabIndex={-1} className="mt-6 font-display text-4xl font-extrabold text-ink outline-none">
        {r.kidTitle}
      </h1>
      <p className="mt-3 text-xl font-semibold text-ink/70">{r.kidText}</p>
      <Button onClick={onContinue} className="mt-10 min-h-14 w-full max-w-sm text-lg">
        {r.parentButton}
      </Button>
    </div>
  )
}

function ParentResults() {
  const { state, dispatch } = useAdmission()
  const { t } = useLang()
  const r = t.admissionFlow.result
  const headingRef = useStepFocus()
  const name = state.student ? firstNameOf(state.student.name) : ''

  return (
    <div className="space-y-6">
      <StepHeader headingRef={headingRef} title={fill(r.title, { name })} subtitle={r.subtitle} />
      {state.results && <StrengthsSummary results={state.results.skills} />}
      <PosterCard />
      <RoadmapCard />
      <ShareImages title={r.images.title} />

      <section className="flex flex-col items-center gap-3 rounded-2xl bg-white p-6 text-center ring-1 ring-brand-200">
        <span aria-hidden className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-700">
          <School className="h-6 w-6" />
        </span>
        <p className="font-display text-2xl font-bold text-ink">{r.admitTitle}</p>
        <p className="text-ink/70">{r.admitText}</p>
      </section>

      <div className="sticky bottom-0 z-10 -mx-4 bg-brand-50/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur sm:-mx-6 sm:px-6">
        <Button
          block
          onClick={() => dispatch({ type: 'step/set', step: 'form' })}
          className="min-h-14 text-lg"
          icon={<ArrowRight aria-hidden className="order-last h-5 w-5" />}
        >
          {r.admitNow}
        </Button>
      </div>
    </div>
  )
}

/** Step 4: strengths, the AI roadmap, the future poster, shareable images, and "Admit Now". */
export default function ResultStep() {
  const { state } = useAdmission()
  // After a refresh the parent is already holding the phone.
  const [view, setView] = useState<'kid' | 'parent'>(state.jobsStarted ? 'parent' : 'kid')
  useResultJobs()

  return view === 'kid' ? <KidCelebration onContinue={() => setView('parent')} /> : <ParentResults />
}
