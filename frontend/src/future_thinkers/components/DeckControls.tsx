import { ArrowLeft, ChevronLeft, ChevronRight, Maximize, Minimize } from 'lucide-react'
import { Link } from 'react-router'
import LangToggle from '../../components/LangToggle'
import { cx } from '../../components/ui/cx'
import { formatNumber } from '../../format'
import type { Lang } from '../../data/content'
import { PAGE_PATH } from '../outline'
import type { DeckUi } from '../slides'

const iconButton = cx(
  'inline-flex h-11 w-11 items-center justify-center rounded-xl text-brand-800 transition-colors',
  'hover:bg-brand-50 focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-brand-500',
  'disabled:cursor-not-allowed disabled:text-brand-300 disabled:hover:bg-transparent',
)

type ControlsProps = {
  ui: DeckUi
  lang: Lang
  index: number
  count: number
  onPrev: () => void
  onNext: () => void
  className?: string
}

/** Previous / next buttons with a "3 / 14" counter. */
export function DeckControls({ ui, lang, index, count, onPrev, onNext, className }: ControlsProps) {
  return (
    <nav
      aria-label={ui.regionLabel}
      className={cx('flex items-center gap-1 rounded-2xl bg-white/95 p-1 shadow-lg ring-1 shadow-brand-900/10 ring-brand-200', className)}
    >
      <button type="button" className={iconButton} onClick={onPrev} disabled={index === 0} aria-label={ui.prev} title={ui.prev}>
        <ChevronLeft aria-hidden className="h-6 w-6" />
      </button>
      <span className="min-w-16 text-center text-sm font-semibold text-brand-800 tabular-nums" aria-hidden>
        {formatNumber(index + 1, lang)} / {formatNumber(count, lang)}
      </span>
      <button
        type="button"
        className={iconButton}
        onClick={onNext}
        disabled={index === count - 1}
        aria-label={ui.next}
        title={ui.next}
      >
        <ChevronRight aria-hidden className="h-6 w-6" />
      </button>
    </nav>
  )
}

type ToolbarProps = {
  ui: DeckUi
  fullscreen: { supported: boolean; active: boolean; toggle: () => void }
  className?: string
}

/** Language toggle and the full-screen button (only where the browser allows it). The toggle is hidden in full screen. */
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
          className={cx(iconButton, 'bg-white shadow-sm ring-1 ring-brand-200')}
        >
          {fullscreen.active ? <Minimize aria-hidden className="h-5 w-5" /> : <Maximize aria-hidden className="h-5 w-5" />}
        </button>
      )}
    </div>
  )
}

/** Back to the Future Thinkers web page (top left of the presentation). */
export function DeckBackLink({ ui, className }: { ui: DeckUi; className?: string }) {
  return (
    <Link
      to={PAGE_PATH}
      aria-label={ui.backLabel}
      title={ui.backLabel}
      className={cx(
        'inline-flex h-11 items-center gap-2 rounded-xl bg-white pr-4 pl-3 text-sm font-semibold text-brand-800 shadow-sm ring-1 ring-brand-200',
        'transition-colors hover:bg-brand-50 focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-brand-500',
        className,
      )}
    >
      <ArrowLeft aria-hidden className="h-5 w-5" />
      {ui.back}
    </Link>
  )
}
