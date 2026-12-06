import { useEffect, useRef, useState } from 'react'
import { firstNameOf } from '../../../shared/roadmapTemplate'
import { formatNumber } from '../../format'
import { useLang } from '../../lang-context'
import Button from '../components/Button'
import Notice from '../components/Notice'
import { classLabel } from '../config/classes'
import { useDisplayedRoadmap } from '../hooks/useDisplayedRoadmap'
import { fill } from '../lib/text'
import { useAdmission } from '../state/admission-context'
import type { ImageKind } from '../render'

type Rendered = Partial<Record<ImageKind, { blob: Blob; url: string }>>

const ORDER: ImageKind[] = ['combined', 'poster', 'roadmap']
const ASPECT: Record<ImageKind, string> = {
  combined: 'aspect-[9/16]',
  poster: 'aspect-[4/5]',
  roadmap: 'aspect-[9/16]',
}

function fileSlug(name: string): string {
  const ascii = name
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-')
    .toLowerCase()
  return ascii || 'student'
}

/** Renders the shareable PNGs on canvas (lazy module) with Download and Share for each. */
export default function ShareImages({ title }: { title: string }) {
  const { state } = useAdmission()
  const { t, lang } = useLang()
  const im = t.admissionFlow.result.images
  const roadmap = useDisplayedRoadmap()
  const { student, poster } = state
  const posterUrl = poster.status === 'ready' ? poster.imageUrl : null
  const profession = poster.profession?.label[lang] ?? ''
  const reason = poster.reason?.[lang] ?? ''

  const [attempt, setAttempt] = useState(0)
  // Everything that changes the pictures; a new key means "re-render the images".
  const renderKey = roadmap ? [roadmap.summary, posterUrl, profession, reason, lang, attempt].join('|') : ''
  const [result, setResult] = useState<{ key: string; ok: boolean; images: Rendered } | null>(null)
  const renderModule = useRef<typeof import('../render') | null>(null)
  const imagesRef = useRef<Rendered>({})

  useEffect(() => {
    if (!roadmap || !student) return
    let cancelled = false
    const strings = {
      schoolName: t.school.name,
      tagline: t.school.tagline,
      contactLine: `${t.school.website}  •  ${t.school.phone}`,
      roadmapTitle: t.admissionFlow.render.roadmapTitle,
      monthLabel: (n: number) => `${t.admissionFlow.render.month} ${formatNumber(n, lang)}`,
      futureTitle: fill(t.admissionFlow.result.poster.future, { profession }),
      reason,
    }
    import('../render')
      .then(async (mod) => {
        renderModule.current = mod
        const out = await mod.renderImages({
          lang,
          strings,
          studentName: student.name,
          classLabel: classLabel(t, student.classId),
          roadmap,
          posterUrl,
        })
        if (cancelled) return
        const next: Rendered = {}
        for (const kind of ORDER) {
          const blob = out[kind]
          if (blob) next[kind] = { blob, url: URL.createObjectURL(blob) }
        }
        Object.values(imagesRef.current).forEach((v) => URL.revokeObjectURL(v.url))
        imagesRef.current = next
        setResult({ key: renderKey, ok: true, images: next })
      })
      .catch(() => {
        if (!cancelled) setResult({ key: renderKey, ok: false, images: imagesRef.current })
      })
    return () => {
      cancelled = true
    }
  }, [renderKey, roadmap, student, posterUrl, profession, reason, lang, t])

  useEffect(() => {
    const ref = imagesRef
    return () => Object.values(ref.current).forEach((v) => URL.revokeObjectURL(v.url))
  }, [])

  const status: 'rendering' | 'ready' | 'error' =
    result?.key !== renderKey ? 'rendering' : result.ok ? 'ready' : 'error'
  const images = result?.images ?? {}

  if (!roadmap || !student) return null

  const slug = `iks-${fileSlug(firstNameOf(student.name))}`
  const meta = {
    title: fill(im.shareTitle, { name: student.name, school: t.school.name }),
    text: `${fill(im.shareText, { name: firstNameOf(student.name), school: t.school.name })} ${t.school.website}`,
  }
  const labels: Record<ImageKind, string> = { combined: im.combined, poster: im.poster, roadmap: im.roadmap }

  const download = (kind: ImageKind) => {
    const img = images[kind]
    if (img && renderModule.current) renderModule.current.downloadBlob(img.blob, `${slug}-${kind}.png`)
  }
  const share = (kind: ImageKind) => {
    const img = images[kind]
    if (img && renderModule.current) void renderModule.current.shareOrDownload(img.blob, `${slug}-${kind}.png`, meta)
  }
  const available = ORDER.filter((k) => images[k])
  const best = available[0]

  return (
    <section aria-labelledby="share-title" className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink/5 sm:p-6">
      <h2 id="share-title" className="font-display text-2xl font-bold">
        📤 {title}
      </h2>
      <p className="mt-1 text-ink/60">{im.subtitle}</p>

      {status === 'rendering' && (
        <div className="mt-5" role="status" aria-live="polite">
          <p className="mb-3 font-semibold text-ink/70">🖼️ {im.rendering}</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="skeleton aspect-[9/16] animate-shimmer rounded-2xl" />
            <div className="skeleton aspect-[9/16] animate-shimmer rounded-2xl" />
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className="mt-5">
          <Notice
            action={
              <Button variant="secondary" onClick={() => setAttempt((n) => n + 1)}>
                {t.admissionFlow.common.retry}
              </Button>
            }
          >
            {im.renderError}
          </Notice>
        </div>
      )}

      {status === 'ready' && best && (
        <>
          <Button block onClick={() => share(best)} className="mt-5 min-h-14 text-lg">
            📲 {im.share}
          </Button>
          <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {available.map((kind) => (
              <li key={kind} className="flex flex-col gap-2">
                <img
                  src={images[kind]?.url}
                  alt={labels[kind]}
                  className={`${ASPECT[kind]} w-full rounded-2xl bg-cream object-cover shadow ring-1 ring-ink/10`}
                />
                <p className="text-center text-sm font-bold">{labels[kind]}</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => download(kind)}
                    className="min-h-12 flex-1 rounded-full border-2 border-ink/10 text-sm font-bold hover:border-brand hover:text-brand-dark"
                  >
                    <span aria-hidden>⬇️</span> {im.download}
                  </button>
                  <button
                    type="button"
                    onClick={() => share(kind)}
                    aria-label={`${im.share}: ${labels[kind]}`}
                    className="grid min-h-12 min-w-12 place-items-center rounded-full bg-brand/10 text-brand-dark hover:bg-brand/20"
                  >
                    📲
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
