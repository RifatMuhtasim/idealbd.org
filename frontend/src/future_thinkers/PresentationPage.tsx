import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type TouchEvent } from 'react'
import { fill } from '../admission/lib/text'
import { cx } from '../components/ui/cx'
import { formatNumber } from '../format'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useLang } from '../lang-context'
import { DeckBackLink, DeckControls, DeckToolbar } from './components/DeckControls'
import {
  BenefitsLayout,
  CoverLayout,
  CtaLayout,
  DiagramLayout,
  EvidenceLayout,
  OverviewLayout,
  PointsLayout,
  PolicyLayout,
  StatementLayout,
  StoryLayout,
  TeamLayout,
} from './components/layouts'
import ProgressBar from './components/ProgressBar'
import SlideFrame from './components/SlideFrame'
import { deck, deckUi, SLIDE_COUNT, SLIDE_ORDER, type DeckUi, type Slide } from './slides'

/** The presentation stage is designed at this size and scaled to fit landscape screens. */
const STAGE_W = 1280
const STAGE_H = 720
const SLIDE_PARAM = 'slide'

const clamp = (n: number) => Math.min(SLIDE_COUNT - 1, Math.max(0, n))

/** ?slide=3 → index 2. Missing or invalid values open the first slide; out-of-range ones are clamped. */
function slideFromUrl(): number {
  const raw = new URLSearchParams(window.location.search).get(SLIDE_PARAM)
  const n = raw === null ? NaN : Number.parseInt(raw, 10)
  return Number.isFinite(n) ? clamp(n - 1) : 0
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
    // Can throw (or reject) when not allowed, e.g. inside an iframe or without a user gesture.
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      // Stay in the window.
    }
  }, [])
  return { supported, active, toggle }
}

function SlideBody({ slide, ui }: { slide: Slide; ui: DeckUi }) {
  switch (slide.kind) {
    case 'cover':
      return <CoverLayout slide={slide} ui={ui} />
    case 'overview':
      return <OverviewLayout slide={slide} ui={ui} />
    case 'points':
      return <PointsLayout slide={slide} ui={ui} />
    case 'statement':
      return <StatementLayout slide={slide} ui={ui} />
    case 'evidence':
      return <EvidenceLayout slide={slide} ui={ui} />
    case 'story':
      return <StoryLayout slide={slide} ui={ui} />
    case 'diagram':
      return <DiagramLayout slide={slide} ui={ui} />
    case 'policy':
      return <PolicyLayout slide={slide} ui={ui} />
    case 'benefits':
      return <BenefitsLayout slide={slide} ui={ui} />
    case 'team':
      return <TeamLayout slide={slide} ui={ui} />
    case 'cta':
      return <CtaLayout slide={slide} ui={ui} />
  }
}

const isTyping = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName))
const isControl = (el: EventTarget | null) => el instanceof HTMLElement && !!el.closest('button, a, [role="button"]')

/**
 * /future-thinkers/presentation: a full-screen, slide-by-slide presentation for parents, opened from
 * the /future-thinkers web page (FutureThinkersPage.tsx). Rendered outside the site's Layout (no navbar
 * or footer); the back button (top left) returns to the web page. See src/App.tsx.
 */
export default function PresentationPage() {
  const { lang, t } = useLang()
  const slides = deck[lang]
  const ui = deckUi[lang]
  useDocumentTitle(t.meta.futureThinkersDeckTitle, t.meta.futureThinkersDeckDescription)

  const [index, setIndex] = useState(slideFromUrl)
  const [direction, setDirection] = useState<1 | -1>(1)
  /** False until the visitor first changes slide, so the first load doesn't steal focus or announce. */
  const [navigated, setNavigated] = useState(false)
  const reduced = useReducedMotion()
  const fullscreen = useFullscreen()
  const { supported: fsSupported, toggle: fsToggle } = fullscreen
  const { w, h } = useViewport()
  const sectionRef = useRef<HTMLElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)

  // Landscape screens big enough to read a scaled slide get the 16:9 stage; phones get a scrolling page.
  const deckMode = w >= 900 && h >= 500 && w / h >= 1.2
  const scale = Math.min(w / STAGE_W, h / STAGE_H)

  const go = useCallback(
    (next: number) => {
      const n = clamp(next)
      if (n === index) return
      setDirection(n > index ? 1 : -1)
      setNavigated(true)
      setIndex(n)
    },
    [index],
  )

  // Keep ?slide= in the address bar in step (replaceState: slide changes don't fill the history).
  // Other parameters, such as ?lang=, are kept.
  useEffect(() => {
    const url = new URL(window.location.href)
    const want = String(index + 1)
    if (url.searchParams.get(SLIDE_PARAM) === want) return
    if (!navigated && !url.searchParams.has(SLIDE_PARAM)) return // a plain /future-thinkers link stays clean
    url.searchParams.set(SLIDE_PARAM, want)
    window.history.replaceState(window.history.state, '', url)
  }, [index, navigated])

  // After a change: focus the new slide's heading (screen readers then read it) and, on phones, go to the top.
  useEffect(() => {
    if (!navigated) return
    const heading = sectionRef.current?.querySelector<HTMLElement>('h1')
    heading?.focus({ preventScroll: true })
    if (!deckMode) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [index, navigated, deckMode])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || isTyping(e.target)) return
      // Space and Enter on a focused button or link should press it, not also change slide.
      if ((e.key === ' ' || e.key === 'Enter') && isControl(e.target)) return
      let handled = true
      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
          go(index + 1)
          break
        case ' ':
          go(index + (e.shiftKey ? -1 : 1))
          break
        case 'ArrowLeft':
        case 'PageUp':
          go(index - 1)
          break
        case 'Home':
          go(0)
          break
        case 'End':
          go(SLIDE_COUNT - 1)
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
  }, [go, index, fsSupported, fsToggle])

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
    // A clear sideways swipe only; vertical scrolling on phones is left alone.
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(index + (dx < 0 ? 1 : -1))
  }

  const key = SLIDE_ORDER[index]
  const slide = slides[key]
  const n = formatNumber(index + 1, lang)
  const total = formatNumber(SLIDE_COUNT, lang)
  const label = fill(ui.slideOf, { n, total })
  const animation = reduced ? '' : direction === 1 ? 'animate-slide-next' : 'animate-slide-prev'

  const frame = (
    <div key={key} className={cx('flex flex-col', deckMode ? 'h-full' : 'min-h-svh', animation)}>
      <SlideFrame ref={sectionRef} ui={ui} eyebrow={slide.eyebrow} title={slide.title} label={label} bare={slide.kind === 'cover'}>
        <SlideBody slide={slide} ui={ui} />
      </SlideFrame>
    </div>
  )
  const controls = (
    <DeckControls
      ui={ui}
      lang={lang}
      index={index}
      count={SLIDE_COUNT}
      onPrev={() => go(index - 1)}
      onNext={() => go(index + 1)}
      className={deckMode ? 'absolute right-8 bottom-5 z-20' : 'fixed right-3 bottom-3 z-20'}
    />
  )
  const toolbar = (
    <>
      {/* In full screen (presenting), only the exit button stays at the top: no Back link or language toggle. */}
      {!fullscreen.active && <DeckBackLink ui={ui} className="absolute top-5 left-5 z-20" />}
      <DeckToolbar ui={ui} fullscreen={fullscreen} className="absolute top-5 right-5 z-20" />
    </>
  )

  return (
    <main
      id="main"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className={
        deckMode
          ? 'fixed inset-0 flex items-center justify-center overflow-hidden bg-brand-100'
          : 'relative min-h-svh overflow-x-clip bg-white'
      }
    >
      <p className="sr-only">{ui.keyboardHint}</p>
      {deckMode ? (
        <div
          className="relative flex-none overflow-hidden bg-white shadow-2xl shadow-brand-900/15"
          style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}
        >
          {frame}
          {toolbar}
          {controls}
          <ProgressBar index={index} count={SLIDE_COUNT} className="absolute inset-x-0 bottom-0 z-20" />
        </div>
      ) : (
        <>
          <ProgressBar index={index} count={SLIDE_COUNT} className="fixed inset-x-0 top-0 z-30" />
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
