import { House, Map, Star } from 'lucide-react'
import { useState } from 'react'
import { formatNumber } from '../../format'
import { useLang } from '../../lang-context'
import { useDisplayedRoadmap } from '../hooks/useDisplayedRoadmap'
import { fill } from '../lib/text'

const ACCENTS = ['bg-brand-500', 'bg-accent', 'bg-brand-300', 'bg-leaf', 'bg-sky']
const INITIAL_MONTHS = 3

function RoadmapSkeleton({ label }: { label: string }) {
  return (
    <div role="status" aria-live="polite" className="space-y-3">
      <p className="flex items-center gap-2 font-semibold text-ink/70">
        <Map aria-hidden className="h-5 w-5 text-brand-700 motion-safe:animate-float" /> {label}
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
    <section aria-labelledby="roadmap-title" className="rounded-2xl bg-white p-5 ring-1 ring-brand-100 sm:p-6">
      <h2 id="roadmap-title" className="flex items-center gap-2 font-display text-2xl font-bold text-ink">
        <Map aria-hidden className="h-6 w-6 text-brand-700" />
        {r.title}
      </h2>
      <p className="mt-1 text-ink/70">{r.subtitle}</p>

      <div className="mt-5">
        {!roadmap ? (
          <RoadmapSkeleton label={r.loading} />
        ) : (
          <>
            <p className="rounded-xl bg-brand-50 p-4 leading-relaxed">{roadmap.summary}</p>
            <ol className="mt-4 space-y-3">
              {roadmap.months.slice(0, expanded ? 12 : INITIAL_MONTHS).map((m, i) => (
                <li key={m.month} className="relative overflow-hidden rounded-xl p-4 pl-6 ring-1 ring-brand-200">
                  <span aria-hidden className={`absolute inset-y-0 left-0 w-2 ${ACCENTS[i % ACCENTS.length]}`} />
                  <p className="text-sm font-semibold text-brand-700">{fill(r.month, { n: formatNumber(m.month, lang) })}</p>
                  <h3 className="font-display text-lg leading-snug font-bold text-ink">{m.theme}</h3>
                  <p className="mt-2 text-sm font-semibold text-ink/70">{r.inClass}</p>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5">
                    {m.learn.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className="mt-2 flex gap-2">
                    <House aria-hidden className="mt-1 h-4 w-4 shrink-0 text-brand-700" />
                    <span>
                      <span className="font-semibold">{r.atHome}: </span>
                      {m.homeActivity}
                    </span>
                  </p>
                  <p className="mt-1 flex gap-2">
                    <Star aria-hidden className="mt-1 h-4 w-4 shrink-0 text-accent-800" />
                    <span>
                      <span className="font-semibold">{r.milestone}: </span>
                      {m.milestone}
                    </span>
                  </p>
                </li>
              ))}
            </ol>
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((v) => !v)}
              className="mt-4 min-h-12 w-full rounded-xl border border-brand-300 font-semibold text-brand-800 hover:bg-brand-50 focus-visible:outline-3 focus-visible:outline-brand-500"
            >
              {expanded ? r.showLess : r.showAll}
            </button>
          </>
        )}
      </div>
    </section>
  )
}
