import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type TouchEvent } from 'react'
import { fill } from '../admission/lib/text'
import { cx } from '../components/ui/cx'
import { formatNumber } from '../format'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useLang } from '../lang-context'
import { DeckBackLink, DeckControls, DeckToolbar } from './components/DeckControls'
import {
  AtomicStoryLayout,
  CoverLayout,
  CtaLayout,
  FatherStoryLayout,
  PillarsLayout,
  ProblemLayout,
  ResearchFaqLayout,
  SchoolBenefitsLayout,
  SolutionLayout,
} from './components/layouts'
import ProgressBar from './components/ProgressBar'
import SlideFrame from './components/SlideFrame'
import { getDeckOutline } from './outline'
import { deckSlides, deckUi, type Slide } from './slides'

/** Designed 16:9 stage size, scaled cleanly on desktop and fullscreen displays. */
const STAGE_W = 1280
const STAGE_H = 720
const SLIDE_PARAM = 'slide'

const clamp = (n: number, count: number) => Math.min(count - 1, Math.max(0, n))

/** ?slide=3 → index 2. Missing or invalid values open slide 1; out-of-range values clamp cleanly. */
function slideFromUrl(count: number): number {
  const raw = new URLSearchParams(window.location.search).get(SLIDE_PARAM)
  const n = raw === null ? NaN : Number.parseInt(raw, 10)
  return Number.isFinite(n) ? clamp(n - 1, count) : 0
}

function subscribeResize(cb: () => void) {
  window.addEventListener('resize', cb)
  return () => window.removeEventListener('resize', cb)
}

function useViewport() {
  const snap = useSyncExternalStore(
    subscribeResize,
    () => `${window.innerWidth}x${window.innerHeight}`,
    () => `${STAGE_W}x${STAGE_H}`,
  )
  const [w, h] = snap.split('x').map(Number)
  return { w, h }
}

function subscribeFullscreen(cb: () => void) {
  document.addEventListener('fullscreenchange', cb)
  return () => document.removeEventListener('fullscreenchange', cb)
}

function useFullscreen() {
  const active = useSyncExternalStore(subscribeFullscreen, () => !!document.fullscreenElement, () => false)
  const supported = typeof document !== 'undefined' && !!document.fullscreenEnabled
  const toggle = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      // Stay in the current window when fullscreen is blocked.
    }
  }, [])
  return { supported, active, toggle }
}

function SlideBody({ slide }: { slide: Slide }) {
  switch (slide.kind) {
    case 'cover':
      return <CoverLayout slide={slide} />
    case 'problem':
      return <ProblemLayout slide={slide} />
    case 'solution':
      return <SolutionLayout slide={slide} />
    case 'fatherStory':
      return <FatherStoryLayout slide={slide} />
    case 'atomicStory':
      return <AtomicStoryLayout slide={slide} />
    case 'pillars':
      return <PillarsLayout slide={slide} />
    case 'schoolBenefits':
      return <SchoolBenefitsLayout slide={slide} />
    case 'researchFaq':
      return <ResearchFaqLayout slide={slide} />
    case 'cta':
      return <CtaLayout slide={slide} />
  }
}

const isTyping = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName))
const isControl = (el: EventTarget | null) => el instanceof HTMLElement && !!el.closest('button, a, [role="button"]')

/**
 * /future-thinkers/presentation: 9-slide parent-facing admission presentation for
 * Ideal Kindergarten School, linking back to the detailed programme & research page (/future-thinkers).
 */
export default function PresentationPage() {
  const { lang, t } = useLang()
  const slides = deckSlides[lang]
  const count = slides.length
  const outline = getDeckOutline(lang)
  const ui = deckUi[lang]

  useDocumentTitle(t.meta.futureThinkersDeckTitle, t.meta.futureThinkersDeckDescription)

  const [index, setIndex] = useState(() => slideFromUrl(count))
  const [direction, setDirection] = useState<1 | -1>(1)
  const [navigated, setNavigated] = useState(false)
  const reduced = useReducedMotion()
  const fullscreen = useFullscreen()
  const { supported: fsSupported, toggle: fsToggle } = fullscreen
  const { w, h } = useViewport()
  const sectionRef = useRef<HTMLElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)

  // Desktop landscape screens get the 16:9 scaled stage; tablets and phones get adaptive vertical layouts.
  const deckMode = w >= 1024 && h >= 580 && w / h >= 1.35
  const scale = Math.min(w / STAGE_W, h / STAGE_H)

  const safeIndex = clamp(index, count)

  const go = useCallback(
    (next: number) => {
      const n = clamp(next, count)
      if (n === safeIndex) return
      setDirection(n > safeIndex ? 1 : -1)
      setNavigated(true)
      setIndex(n)
    },
    [count, safeIndex],
  )

  // Keep ?slide= synchronised in the address bar without breaking ?lang= or unrelated parameters.
  useEffect(() => {
    const url = new URL(window.location.href)
    const want = String(safeIndex + 1)
    if (url.searchParams.get(SLIDE_PARAM) === want) return
    if (!navigated && !url.searchParams.has(SLIDE_PARAM)) return
    url.searchParams.set(SLIDE_PARAM, want)
    window.history.replaceState(window.history.state, '', url)
  }, [safeIndex, navigated])

  // Move focus to the active slide heading after navigation (not initial load) for screen readers.
  useEffect(() => {
    if (!navigated) return
    const heading = sectionRef.current?.querySelector<HTMLElement>('h1')
    heading?.focus({ preventScroll: true })
    if (!deckMode) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [safeIndex, navigated, deckMode])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || isTyping(e.target)) return
      if ((e.key === ' ' || e.key === 'Enter') && isControl(e.target)) return
      let handled = true
      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
          go(safeIndex + 1)
          break
        case ' ':
          go(safeIndex + (e.shiftKey ? -1 : 1))
          break
        case 'ArrowLeft':
        case 'PageUp':
          go(safeIndex - 1)
          break
        case 'Home':
          go(0)
          break
        case 'End':
          go(count - 1)
          break
        case 'f':
        case 'F':
          if (fsSupported) void fsToggle()
          else handled = false
          break
        default:
          handled = false
      }
      if (handled) e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, safeIndex, count, fsSupported, fsToggle])

  function onTouchStart(e: TouchEvent) {
    const p = e.touches[0]
    touch.current = e.touches.length === 1 ? { x: p.clientX, y: p.clientY } : null
  }
  function onTouchEnd(e: TouchEvent) {
    const start = touch.current
    touch.current = null
    if (!start) return
    const p = e.changedTouches[0]
    const dx = p.clientX - start.x
    const dy = p.clientY - start.y
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(safeIndex + (dx < 0 ? 1 : -1))
  }

  const slide = slides[safeIndex]
  const n = formatNumber(safeIndex + 1, lang)
  const total = formatNumber(count, lang)
  const label = fill(ui.slideOf, { n, total })
  const animation = reduced ? '' : direction === 1 ? 'animate-slide-next' : 'animate-slide-prev'

  const frame = (
    <div key={slide.kind} className={cx('flex flex-col', deckMode ? 'h-full' : 'min-h-svh', animation)}>
      <SlideFrame
        ref={sectionRef}
        ui={ui}
        eyebrow={slide.eyebrow}
        title={slide.title}
        label={label}
        slideKind={slide.kind}
        bare={slide.kind === 'cover'}
      >
        <SlideBody slide={slide} />
      </SlideFrame>
    </div>
  )

  const controls = (
    <DeckControls
      ui={ui}
      lang={lang}
      index={safeIndex}
      outline={outline}
      onSelect={go}
      onPrev={() => go(safeIndex - 1)}
      onNext={() => go(safeIndex + 1)}
      minimal={fullscreen.active}
      className={deckMode ? 'absolute right-6 bottom-2.5 z-20' : 'fixed bottom-3 left-1/2 z-30 -translate-x-1/2'}
    />
  )

  const toolbar = (
    <>
      {!fullscreen.active && (
        <DeckBackLink ui={ui} className={deckMode ? 'absolute top-3.5 left-6 z-20' : 'fixed top-3 left-3 z-30'} />
      )}
      <DeckToolbar
        ui={ui}
        fullscreen={fullscreen}
        className={deckMode ? 'absolute top-3.5 right-6 z-20' : 'fixed top-3 right-3 z-30'}
      />
    </>
  )

  return (
    <main
      id="main"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className={
        deckMode
          ? fullscreen.active
            ? 'fixed inset-0 flex items-center justify-center overflow-hidden bg-[#12141d]'
            : 'fixed inset-0 flex items-center justify-center overflow-hidden bg-linear-to-br from-[#1d202e] via-[#262a3b] to-[#171924]'
          : 'relative min-h-svh overflow-x-clip bg-[#f7f9fc]'
      }
    >
      <p className="sr-only">{ui.keyboardHint}</p>
      {deckMode ? (
        <div
          className="relative flex-none overflow-hidden rounded-xl bg-white shadow-2xl shadow-brand-900/15 ring-1 ring-brand-200/70"
          style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}
        >
          {frame}
          {toolbar}
          {controls}
          <ProgressBar index={safeIndex} count={count} className="absolute inset-x-0 bottom-0 z-20" />
        </div>
      ) : (
        <>
          <ProgressBar index={safeIndex} count={count} className="fixed inset-x-0 top-0 z-40" />
          {frame}
          {toolbar}
          {controls}
        </>
      )}
      <p aria-live="polite" aria-atomic="true" className="sr-only">
        {navigated ? fill(ui.announce, { n, total, title: slide.title }) : ''}
      </p>
    </main>
  )
}
