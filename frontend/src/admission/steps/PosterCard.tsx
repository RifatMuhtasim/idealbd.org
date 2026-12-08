import { Paintbrush, Palette, RotateCcw, Sparkles, Star } from 'lucide-react'
import { useEffect, useState } from 'react'
import { formatNumber } from '../../format'
import { useLang } from '../../lang-context'
import Button from '../components/Button'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { startPoster } from '../lib/jobs'
import { fill } from '../lib/text'
import { useAdmission } from '../state/admission-context'

const EXPECTED_MS = 120_000

/** Waiting state: animated brush, rotating messages and a soft progress bar that never claims 100%. */
function PosterWaiting() {
  const { t } = useLang()
  const p = t.admissionFlow.result.poster
  const { state } = useAdmission()
  const reduced = useReducedMotion()
  const [mountedAt] = useState(() => Date.now())
  const startedAt = state.poster.startedAt ?? mountedAt
  const [now, setNow] = useState(mountedAt)

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 500)
    return () => clearInterval(id)
  }, [])

  const elapsed = Math.max(0, now - startedAt)
  const progress = Math.min(0.95, 1 - Math.exp(-elapsed / EXPECTED_MS))
  const message = p.waiting[Math.floor(elapsed / 4000) % p.waiting.length]

  return (
    <div className="flex flex-col items-center gap-5 py-6 text-center">
      <div className="relative grid h-32 w-32 place-items-center" aria-hidden>
        <span
          className={`absolute inset-0 rounded-full border-8 border-brand-100 border-t-brand-700 ${reduced ? '' : 'animate-spin'}`}
          style={{ animationDuration: '1.6s' }}
        />
        <Palette className={`h-12 w-12 text-brand-700 ${reduced ? '' : 'animate-float'}`} strokeWidth={1.5} />
      </div>
      <p className="min-h-[3em] font-display text-xl font-bold text-ink" aria-live="polite">
        {message}
      </p>
      <div
        className="h-2.5 w-full max-w-xs overflow-hidden rounded-full bg-brand-100"
        role="progressbar"
        aria-label={p.title}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-700 transition-[width] duration-500"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
      <p className="text-sm text-ink/70">{p.waitingNote}</p>
    </div>
  )
}

/** The future poster card: waiting, ready, or a friendly retry. Not shown when there is no photo. */
export default function PosterCard() {
  const { state, dispatch } = useAdmission()
  const { t, lang } = useLang()
  const p = t.admissionFlow.result.poster
  const { poster, applicationId, student } = state
  if (!state.photoUrl || poster.status === 'none' || !applicationId) return null

  const profession = poster.profession?.label[lang] ?? ''

  return (
    <section aria-labelledby="poster-title" className="rounded-2xl bg-white p-5 ring-1 ring-brand-100 sm:p-6">
      <h2 id="poster-title" className="flex items-center gap-2 font-display text-2xl font-bold text-ink">
        <Sparkles aria-hidden className="h-6 w-6 text-accent-800" />
        {p.title}
      </h2>
      <p className="mt-1 text-ink/70">{p.subtitle}</p>

      {(poster.status === 'pending' || poster.status === 'starting') && <PosterWaiting />}

      {poster.status === 'ready' && poster.imageUrl && (
        <figure className="mt-5">
          <div className="relative mx-auto max-w-sm">
            <img
              src={poster.imageUrl}
              alt={fill(p.alt, { name: student?.name ?? '', profession })}
              width={1024}
              height={1536}
              className="aspect-[2/3] w-full rounded-3xl object-cover shadow-lg ring-8 ring-accent/30"
            />
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-brand-700 px-5 py-2 font-display text-lg font-extrabold whitespace-nowrap text-white shadow-lg">
              {fill(p.future, { profession })}
            </span>
          </div>
          {poster.reason && (
            <figcaption className="mt-8 flex items-start justify-center gap-2 text-center font-semibold text-ink/70">
              <Star aria-hidden className="mt-1 h-4 w-4 shrink-0 text-accent-800" />
              {poster.reason[lang]}
            </figcaption>
          )}
        </figure>
      )}

      {poster.status === 'failed' && (
        <div className="mt-5 flex flex-col items-center gap-3 rounded-xl bg-brand-50 p-5 text-center" role="alert">
          <Paintbrush aria-hidden className="h-9 w-9 text-brand-700" strokeWidth={1.5} />
          {poster.attemptsLeft > 0 ? (
            <>
              <p className="font-semibold">{p.failed}</p>
              <Button onClick={() => void startPoster(dispatch, applicationId)} icon={<RotateCcw aria-hidden className="h-4 w-4" />}>
                {p.tryAgain}
              </Button>
              <p className="text-sm text-ink/70">{fill(p.triesLeft, { n: formatNumber(poster.attemptsLeft, lang) })}</p>
            </>
          ) : (
            <p className="font-semibold">{p.noTriesLeft}</p>
          )}
        </div>
      )}
    </section>
  )
}
