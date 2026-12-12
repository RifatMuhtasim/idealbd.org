import { ArrowLeft, ChevronLeft, ChevronRight, Layers, Maximize, Minimize, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import LangToggle from '../../components/LangToggle'
import { cx } from '../../components/ui/cx'
import type { Lang } from '../../data/content'
import { fill } from '../../admission/lib/text'
import { formatNumber } from '../../format'
import { PAGE_PATH, type OutlineItem } from '../outline'
import type { DeckUi } from '../slides'

const iconButton = cx(
  'inline-flex h-9 w-9 items-center justify-center rounded-xl text-brand-800 transition-colors',
  'hover:bg-brand-50 focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-brand-500',
  'disabled:cursor-not-allowed disabled:text-brand-300 disabled:hover:bg-transparent',
)

type ControlsProps = {
  ui: DeckUi
  lang: Lang
  index: number
  outline: OutlineItem[]
  onSelect: (index: number) => void
  onPrev: () => void
  onNext: () => void
  /** In full screen, show only the simple previous/next arrow buttons. */
  minimal?: boolean
  className?: string
}

/**
 * Navigation bar with previous/next buttons, clickable slide indicators,
 * and an accessible slide-jump menu showing current slide number, total, and title.
 */
export function DeckControls({ ui, lang, index, outline, onSelect, onPrev, onNext, minimal = false, className }: ControlsProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const current = outline[index]
  const count = outline.length

  useEffect(() => {
    if (!menuOpen) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.stopPropagation()
        setMenuOpen(false)
      }
    }
    function onPointerDown(e: PointerEvent) {
      if (!containerRef.current?.contains(e.target as Node)) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [menuOpen])

  return (
    <nav aria-label={ui.regionLabel} className={className}>
      <div ref={containerRef} className="relative">
        {!minimal && menuOpen && (
        <div
          role="dialog"
          aria-label={ui.jumpMenuLabel}
          className="absolute bottom-14 left-1/2 z-40 w-72 max-w-[calc(100vw-1.5rem)] -translate-x-1/2 rounded-2xl bg-white p-2 shadow-2xl ring-1 shadow-brand-900/15 ring-brand-200 sm:right-0 sm:left-auto sm:w-80 sm:translate-x-0"
        >
          <div className="flex items-center justify-between border-b border-brand-100 px-3 py-2">
            <span className="text-xs font-bold text-brand-700">{ui.jumpMenuLabel}</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label={ui.closeMenu}
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-brand-700 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-500"
            >
              <X aria-hidden className="h-4 w-4" />
            </button>
          </div>
          <ol className="mt-1 max-h-72 space-y-0.5 overflow-y-auto p-1">
            {outline.map((item) => {
              const active = item.index === index
              return (
                <li key={item.kind}>
                  <button
                    type="button"
                    aria-current={active ? 'step' : undefined}
                    onClick={() => {
                      onSelect(item.index)
                      setMenuOpen(false)
                    }}
                    className={cx(
                      'flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-sm transition-colors',
                      'focus-visible:outline-2 focus-visible:outline-brand-500',
                      active ? 'bg-brand-700 font-semibold text-white' : 'text-ink hover:bg-brand-50',
                    )}
                  >
                    <span
                      className={cx(
                        'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold tabular-nums',
                        active ? 'bg-white/20 text-white' : 'bg-brand-100 text-brand-800',
                      )}
                    >
                      {formatNumber(item.number, lang)}
                    </span>
                    <span className="min-w-0 flex-1 truncate">{item.menuTitle}</span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>
      )}

      <div className="flex items-center gap-1 rounded-2xl bg-white/92 p-1 shadow-lg ring-1 shadow-brand-900/8 ring-brand-200/80 backdrop-blur-md">
        <button type="button" className={iconButton} onClick={onPrev} disabled={index === 0} aria-label={ui.prev} title={ui.prev}>
          <ChevronLeft aria-hidden className="h-5 w-5" />
        </button>

        {/* Clickable indicator dots and slide-jump dock (hidden in full screen) */}
        {!minimal && (
          <>
            <div className="hidden items-center gap-1 px-1.5 sm:flex" role="group" aria-label={ui.jumpMenuLabel}>
              {outline.map((item) => {
                const active = item.index === index
                const label = fill(ui.jumpToSlide, { n: formatNumber(item.number, lang), title: item.menuTitle })
                return (
                  <button
                    key={item.kind}
                    type="button"
                    onClick={() => onSelect(item.index)}
                    aria-label={label}
                    aria-current={active ? 'step' : undefined}
                    title={label}
                    className={cx(
                      'h-2.5 rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
                      active ? 'w-6 bg-brand-700' : 'w-2.5 bg-brand-200 hover:bg-brand-400',
                    )}
                  />
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label={`${ui.jumpMenuLabel} (${formatNumber(index + 1, lang)} / ${formatNumber(count, lang)}: ${current.menuTitle})`}
              title={ui.jumpMenuLabel}
              className={cx(
                'inline-flex h-9 items-center gap-1.5 rounded-xl px-2.5 text-xs font-semibold text-brand-800 transition-colors sm:text-sm',
                'hover:bg-brand-50 focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-brand-500',
              )}
            >
              <Layers aria-hidden className="h-3.5 w-3.5 text-brand-600" />
              <span className="whitespace-nowrap tabular-nums">
                {formatNumber(index + 1, lang)} / {formatNumber(count, lang)}
              </span>
              <span className="hidden max-w-32 truncate text-brand-600 md:inline">· {current.menuTitle}</span>
            </button>
          </>
        )}

        <button
          type="button"
          className={iconButton}
          onClick={onNext}
          disabled={index === count - 1}
          aria-label={ui.next}
          title={ui.next}
        >
          <ChevronRight aria-hidden className="h-5 w-5" />
        </button>
      </div>
      </div>
    </nav>
  )
}

type ToolbarProps = {
  ui: DeckUi
  fullscreen: { supported: boolean; active: boolean; toggle: () => void }
  className?: string
}

/** Language toggle and fullscreen button in the top-right corner (language toggle hidden in full screen). */
export function DeckToolbar({ ui, fullscreen, className }: ToolbarProps) {
  const label = fullscreen.active ? ui.exitFullscreen : ui.enterFullscreen
  return (
    <div className={cx('flex items-center gap-2', className)}>
      {!fullscreen.active && <LangToggle className="shadow-sm" />}
      {fullscreen.supported && (
        <button
          type="button"
          onClick={fullscreen.toggle}
          aria-label={label}
          aria-pressed={fullscreen.active}
          title={`${label} (F)`}
          className={cx(iconButton, 'bg-white/90 shadow-xs ring-1 ring-brand-200/80 backdrop-blur-md')}
        >
          {fullscreen.active ? <Minimize aria-hidden className="h-4.5 w-4.5" /> : <Maximize aria-hidden className="h-4.5 w-4.5" />}
        </button>
      )}
    </div>
  )
}

/** Back to the Future Thinkers programme & research page (top left). */
export function DeckBackLink({ ui, className }: { ui: DeckUi; className?: string }) {
  return (
    <Link
      to={PAGE_PATH}
      aria-label={ui.backLabel}
      title={ui.backLabel}
      className={cx(
        'inline-flex h-9 items-center gap-2 rounded-xl bg-white/90 pr-3.5 pl-3 text-xs font-semibold text-brand-800 shadow-xs ring-1 ring-brand-200/80 backdrop-blur-md sm:text-sm',
        'transition-colors hover:bg-brand-50 focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-brand-500',
        className,
      )}
    >
      <ArrowLeft aria-hidden className="h-4.5 w-4.5" />
      <span className="hidden sm:inline">{ui.back}</span>
    </Link>
  )
}
