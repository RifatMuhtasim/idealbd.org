import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { fill } from '../admission/lib/text'
import { formatNumber } from '../format'
import { useLang } from '../lang-context'
import Section from './ui/Section'
import SectionHeading from './ui/SectionHeading'

/** Photo grid with an accessible lightbox. Hidden until content.gallery.items is filled in. */
export default function Gallery() {
  const { t, lang } = useLang()
  const g = t.gallery
  const photos = g.items
  const [index, setIndex] = useState<number | null>(null)
  const triggers = useRef<Array<HTMLButtonElement | null>>([])
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  const close = useCallback(() => {
    setIndex((current) => {
      // Return focus to the photo that opened the lightbox.
      if (current !== null) requestAnimationFrame(() => triggers.current[current]?.focus())
      return null
    })
  }, [])
  const step = useCallback(
    (delta: number) => setIndex((i) => (i === null ? i : (i + delta + photos.length) % photos.length)),
    [photos.length],
  )

  const open = index !== null
  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    document.documentElement.classList.add('menu-open')
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') step(1)
      else if (e.key === 'ArrowLeft') step(-1)
      else if (e.key === 'Tab' && dialogRef.current) {
        const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button'))
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('menu-open')
    }
  }, [open, close, step])

  if (photos.length === 0) return null
  const total = formatNumber(photos.length, lang)
  const current = index === null ? null : photos[index]

  return (
    <Section id="gallery" tone="white" labelledBy="gallery-title">
      <SectionHeading id="gallery-title" eyebrow={g.eyebrow} title={g.title} />
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {photos.map((p, i) => (
          <li key={p.src} className="mb-4 break-inside-avoid">
            <button
              ref={(el) => {
                triggers.current[i] = el
              }}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={fill(g.open, { n: formatNumber(i + 1, lang), total })}
              className="block w-full overflow-hidden rounded-2xl ring-1 ring-brand-100 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
            >
              <img
                src={p.src}
                width={p.width}
                height={p.height}
                alt={p.alt}
                loading="lazy"
                decoding="async"
                className="h-auto w-full transition-transform duration-300 motion-safe:hover:scale-[1.02]"
              />
            </button>
          </li>
        ))}
      </ul>

      {current && index !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          className="fixed inset-0 z-[60] flex flex-col bg-brand-950/95 p-4 text-white"
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <div className="flex items-center justify-between">
            <p className="text-sm text-brand-200" aria-live="polite">
              {fill(g.counter, { n: formatNumber(index + 1, lang), total })}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 hover:bg-white/20 focus-visible:outline-3 focus-visible:outline-white"
            >
              <X aria-hidden className="h-5 w-5" />
              <span className="sr-only">{g.close}</span>
            </button>
          </div>
          <figure className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3 py-4">
            <img
              src={current.src}
              width={current.width}
              height={current.height}
              alt={current.alt}
              className="max-h-full min-h-0 w-auto max-w-full rounded-xl object-contain"
            />
            <figcaption className="text-center text-brand-200">{current.alt}</figcaption>
          </figure>
          {photos.length > 1 && (
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => step(-1)}
                className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 hover:bg-white/20 focus-visible:outline-3 focus-visible:outline-white"
              >
                <ChevronLeft aria-hidden className="h-6 w-6" />
                <span className="sr-only">{g.previous}</span>
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 hover:bg-white/20 focus-visible:outline-3 focus-visible:outline-white"
              >
                <ChevronRight aria-hidden className="h-6 w-6" />
                <span className="sr-only">{g.next}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </Section>
  )
}
