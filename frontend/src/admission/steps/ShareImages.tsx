import { Download, Images, Share2 } from 'lucide-react'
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

type Rendered = { blob: Blob; url: string }

function fileSlug(name: string): string {
  const ascii = name
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-')
    .toLowerCase()
  return ascii || 'student'
}

/** Renders the shareable Learning Roadmap PNG on canvas (lazy module) with Download and Share. */
export default function ShareImages({ title }: { title: string }) {
  const { state } = useAdmission()
  const { t, lang } = useLang()
  const im = t.admissionFlow.result.images
  const roadmap = useDisplayedRoadmap()
  const { student } = state

  const [attempt, setAttempt] = useState(0)
  // Everything that changes the picture; a new key means "re-render the image".
  const renderKey = roadmap ? [roadmap.summary, lang, attempt].join('|') : ''
  const [result, setResult] = useState<{ key: string; ok: boolean; image: Rendered | null } | null>(null)
  const renderModule = useRef<typeof import('../render') | null>(null)
  const imageRef = useRef<Rendered | null>(null)

  useEffect(() => {
    if (!roadmap || !student) return
    let cancelled = false
    const strings = {
      schoolName: t.school.name,
      tagline: t.school.tagline,
      contactLine: `${t.school.website}  •  ${t.school.phone}`,
      roadmapTitle: t.admissionFlow.render.roadmapTitle,
      monthLabel: (n: number) => `${t.admissionFlow.render.month} ${formatNumber(n, lang)}`,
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
        })
        if (cancelled) return
        const blob = out.roadmap
        const next = blob ? { blob, url: URL.createObjectURL(blob) } : null
        if (imageRef.current) URL.revokeObjectURL(imageRef.current.url)
        imageRef.current = next
        setResult({ key: renderKey, ok: true, image: next })
      })
      .catch(() => {
        if (!cancelled) setResult({ key: renderKey, ok: false, image: imageRef.current })
      })
    return () => {
      cancelled = true
    }
  }, [renderKey, roadmap, student, lang, t])

  useEffect(() => {
    const ref = imageRef
    return () => {
      if (ref.current) URL.revokeObjectURL(ref.current.url)
    }
  }, [])

  const status: 'rendering' | 'ready' | 'error' =
    result?.key !== renderKey ? 'rendering' : result.ok ? 'ready' : 'error'
  const image = result?.image ?? null

  if (!roadmap || !student) return null

  const filename = `iks-${fileSlug(firstNameOf(student.name))}-roadmap.png`
  const meta = {
    title: fill(im.shareTitle, { name: student.name, school: t.school.name }),
    text: `${fill(im.shareText, { name: firstNameOf(student.name), school: t.school.name })} ${t.school.website}`,
  }

  const download = () => {
    if (image && renderModule.current) renderModule.current.downloadBlob(image.blob, filename)
  }
  const share = () => {
    if (image && renderModule.current) void renderModule.current.shareOrDownload(image.blob, filename, meta)
  }

  return (
    <section aria-labelledby="share-title" className="rounded-2xl bg-white p-5 ring-1 ring-brand-100 sm:p-6">
      <h2 id="share-title" className="flex items-center gap-2 font-display text-2xl font-bold text-ink">
        <Share2 aria-hidden className="h-6 w-6 text-brand-700" />
        {title}
      </h2>
      <p className="mt-1 text-ink/70">{im.subtitle}</p>

      {status === 'rendering' && (
        <div className="mt-5" role="status" aria-live="polite">
          <p className="mb-3 flex items-center gap-2 font-semibold text-ink/70">
            <Images aria-hidden className="h-5 w-5 text-brand-700" />
            {im.rendering}
          </p>
          <div className="mx-auto max-w-xs">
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

      {status === 'ready' && image && (
        <div className="mt-5 flex flex-col items-center gap-4">
          <img
            src={image.url}
            alt={im.roadmap}
            className="aspect-[9/16] w-full max-w-xs rounded-xl bg-brand-50 object-cover ring-1 ring-brand-200"
          />
          <div className="flex w-full max-w-xs gap-3">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={download}
              icon={<Download aria-hidden className="h-4 w-4" />}
            >
              {im.download}
            </Button>
            <Button className="flex-1" onClick={share} icon={<Share2 aria-hidden className="h-4 w-4" />}>
              {im.share}
            </Button>
          </div>
        </div>
      )}
    </section>
  )
}
