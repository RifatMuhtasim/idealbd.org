import { useState } from 'react'
import { formatNumber } from '../../format'
import { useLang } from '../../lang-context'
import { useDisplayedRoadmap } from '../hooks/useDisplayedRoadmap'
import { fill } from '../lib/text'

const ACCENTS = ['bg-sun', 'bg-coral', 'bg-sky', 'bg-leaf', 'bg-brand']
const INITIAL_MONTHS = 3

function RoadmapSkeleton({ label }: { label: string }) {
  return (
    <div role="status" aria-live="polite" className="space-y-3">
      <p className="flex items-center gap-2 font-semibold text-ink/70">
        <span aria-hidden className="motion-safe:animate-float">🗺️</span> {label}
      </p>
      <div className="skeleton h-5 w-11/12 animate-shimmer rounded-lg" />
      <div className="skeleton h-5 w-3/4 animate-shimmer rounded-lg" />
      {[0, 1, 2].map((i) => (
        <div key={i} className="skeleton h-28 w-full animate-shimmer rounded-2xl" />
      ))}
    </div>
  )
}

/** The 12-month roadmap. Shows a skeleton until it is ready, then the first months with "show all". */
export default function RoadmapCard() {
  const { t, lang } = useLang()
  const r = t.admissionFlow.result.roadmap
  const roadmap = useDisplayedRoadmap()
  const [expanded, setExpanded] = useState(false)

  return (
    <section aria-labelledby="roadmap-title" className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink/5 sm:p-6">
      <h2 id="roadmap-title" className="font-display text-2xl font-bold">
        🗺️ {r.title}
      </h2>
      <p className="mt-1 text-ink/60">{r.subtitle}</p>

      <div className="mt-5">
        {!roadmap ? (
          <RoadmapSkeleton label={r.loading} />
        ) : (
          <>
            <p className="rounded-2xl bg-cream p-4 leading-relaxed">{roadmap.summary}</p>
            <ol className="mt-4 space-y-3">
              {roadmap.months.slice(0, expanded ? 12 : INITIAL_MONTHS).map((m, i) => (
                <li key={m.month} className="relative overflow-hidden rounded-2xl p-4 pl-6 ring-1 ring-ink/10">
                  <span aria-hidden className={`absolute inset-y-0 left-0 w-2 ${ACCENTS[i % ACCENTS.length]}`} />
                  <p className="text-sm font-bold text-brand-dark">{fill(r.month, { n: formatNumber(m.month, lang) })}</p>
                  <h3 className="font-display text-lg leading-snug font-bold">{m.theme}</h3>
                  <p className="mt-2 text-sm font-bold text-ink/60">{r.inClass}</p>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5">
                    {m.learn.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className="mt-2">
                    <span className="font-bold">🏠 {r.atHome}: </span>
                    {m.homeActivity}
                  </p>
                  <p className="mt-1">
                    <span className="font-bold">⭐ {r.milestone}: </span>
                    {m.milestone}
                  </p>
                </li>
              ))}
            </ol>
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((v) => !v)}
              className="mt-4 min-h-12 w-full rounded-full border-2 border-brand/20 font-bold text-brand-dark hover:bg-brand/5"
            >
              {expanded ? r.showLess : r.showAll}
            </button>
          </>
        )}
      </div>
    </section>
  )
}
