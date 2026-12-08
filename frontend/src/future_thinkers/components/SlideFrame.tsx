import { forwardRef, type ReactNode } from 'react'
import { cx } from '../../components/ui/cx'
import { DECK_ICONS } from './icons'
import type { DeckIcon, DeckUi } from '../slides'

type Props = {
  ui: DeckUi
  eyebrow: string
  title: string
  /** "3 of 14" */
  label: string
  /** The cover draws its own heading. */
  bare?: boolean
  className?: string
  children: ReactNode
}

/**
 * One slide: the small "Future Thinkers · …" label, the slide title (the page's only h1, since one
 * slide is shown at a time), the content and the partnership footer line. The header and footer
 * keep clear of the language toggle (top right) and the slide controls (bottom right).
 *
 * Layouts use container queries (@4xl = 56rem), so the 1280 px presentation stage always gets the
 * wide layout, however much it is scaled down, and phones get the stacked one.
 */
const SlideFrame = forwardRef<HTMLElement, Props>(function SlideFrame(
  { ui, eyebrow, title, label, bare, className, children },
  ref,
) {
  return (
    <section
      ref={ref}
      aria-roledescription="slide"
      aria-label={label}
      className={cx('@container relative flex flex-1 flex-col overflow-hidden bg-white', className)}
    >
      {!bare && (
        <header className="px-5 pt-20 @4xl:px-16 @4xl:pt-[4.5rem] @4xl:pr-72">
          <p className="eyebrow flex items-center gap-2.5 text-brand-700">
            <span aria-hidden className="h-1.5 w-6 shrink-0 rounded-full bg-accent" />
            <span>
              {ui.deckLabel} <span aria-hidden>·</span> {eyebrow}
            </span>
          </p>
          <h1 tabIndex={-1} className="mt-1.5 font-display text-[1.875rem] leading-tight font-extrabold text-ink outline-none @4xl:text-[2.5rem]">
            {title}
          </h1>
        </header>
      )}
      <div className={cx('flex min-h-0 flex-1 flex-col', !bare && 'px-5 py-6 @4xl:px-16 @4xl:pt-6 @4xl:pb-4')}>{children}</div>
      <footer className="flex items-center gap-2 px-5 pt-2 pb-28 text-sm font-medium text-brand-700 @4xl:px-16 @4xl:pb-6 @4xl:pr-80">
        <span aria-hidden className="h-px w-8 bg-brand-300" />
        {ui.footer}
      </footer>
    </section>
  )
})

export default SlideFrame

/** A round tinted icon. */
export function DeckIconBadge({ icon, className, size = 'md' }: { icon: DeckIcon; className?: string; size?: 'sm' | 'md' | 'lg' }) {
  const Icon = DECK_ICONS[icon]
  const box = size === 'lg' ? 'h-14 w-14 rounded-2xl' : size === 'sm' ? 'h-9 w-9 rounded-xl' : 'h-11 w-11 rounded-xl'
  const glyph = size === 'lg' ? 'h-7 w-7' : size === 'sm' ? 'h-4.5 w-4.5' : 'h-5.5 w-5.5'
  return (
    <span aria-hidden className={cx('inline-flex shrink-0 items-center justify-center bg-brand-50 text-brand-800 ring-1 ring-brand-200', box, className)}>
      <Icon className={glyph} strokeWidth={1.9} />
    </span>
  )
}
