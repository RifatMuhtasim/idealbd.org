import { forwardRef, type ReactNode } from 'react'
import { LOGO_MARK_SVG } from '../../brand'
import { cx } from '../../components/ui/cx'
import type { DeckIcon, DeckUi } from '../slides'
import { DECK_ICONS } from './icons'

type Props = {
  ui: DeckUi
  eyebrow: string
  title: string
  /** e.g. "2 of 9" */
  label: string
  /** Cover draws its own hero heading. */
  bare?: boolean
  className?: string
  children: ReactNode
}

/**
 * Shared slide shell with eyebrow, slide title (only h1 in view), content area,
 * and consistent IKS × Tablab Research footer.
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
        <header className="px-5 pt-16 @2xl:px-10 @4xl:px-14 @4xl:pt-[3.85rem] @4xl:pr-68">
          <EyebrowLabel text={`${ui.deckLabel} · ${eyebrow}`} />
          <h1
            tabIndex={-1}
            className="mt-1 font-display text-[1.6rem] leading-[1.2] font-extrabold text-ink outline-none @2xl:text-[1.85rem] @4xl:text-[2rem]"
          >
            {title}
          </h1>
        </header>
      )}

      <div className={cx('flex min-h-0 flex-1 flex-col', !bare && 'px-5 py-3.5 @2xl:px-10 @4xl:px-14 @4xl:pt-2.5 @4xl:pb-2')}>
        {children}
      </div>

      <footer className="flex items-center gap-2.5 border-t border-brand-100/80 bg-surface/60 px-5 pt-2.5 pb-20 text-xs font-medium text-brand-700 @2xl:px-10 @4xl:border-t-0 @4xl:bg-transparent @4xl:px-14 @4xl:pt-1 @4xl:pb-4.5 @4xl:pr-[28rem] @4xl:text-sm">
        <img src={LOGO_MARK_SVG} alt="" width={18} height={18} className="h-4.5 w-4.5 shrink-0 opacity-90" />
        <span aria-hidden className="h-px w-5 bg-brand-300" />
        <span className="truncate">{ui.footer}</span>
      </footer>
    </section>
  )
})

export default SlideFrame

/** Eyebrow label with warm accent indicator. */
export function EyebrowLabel({ text, className }: { text: string; className?: string }) {
  return (
    <p className={cx('eyebrow flex items-center gap-2 text-brand-700', className)}>
      <span aria-hidden className="h-1.5 w-5 shrink-0 rounded-full bg-accent" />
      <span>{text}</span>
    </p>
  )
}

/** Shared section heading label inside slides. */
export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return <h2 className={cx('eyebrow text-brand-700', className)}>{children}</h2>
}

/** Round tinted icon container using Lucide icons. */
export function DeckIconBadge({
  icon,
  className,
  size = 'md',
}: {
  icon: DeckIcon
  className?: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
}) {
  const Icon = DECK_ICONS[icon]
  const box =
    size === 'lg'
      ? 'h-12 w-12 rounded-2xl'
      : size === 'xs'
        ? 'h-7 w-7 rounded-lg'
        : size === 'sm'
          ? 'h-9 w-9 rounded-xl'
          : 'h-10.5 w-10.5 rounded-xl'
  const glyph =
    size === 'lg' ? 'h-6 w-6' : size === 'xs' ? 'h-4 w-4' : size === 'sm' ? 'h-4.5 w-4.5' : 'h-5 w-5'

  return (
    <span
      aria-hidden
      className={cx(
        'inline-flex shrink-0 items-center justify-center bg-brand-50 text-brand-800 ring-1 ring-brand-200',
        box,
        className,
      )}
    >
      <Icon className={glyph} strokeWidth={1.9} />
    </span>
  )
}

/** Consistent supporting card container with optional staggered reveal delay. */
export function SupportCard({
  children,
  className,
  staggerMs,
}: {
  children: ReactNode
  className?: string
  staggerMs?: number
}) {
  return (
    <div
      style={staggerMs !== undefined ? { ['--stagger' as string]: `${staggerMs}ms` } : undefined}
      className={cx(
        'rounded-2xl bg-surface p-4 ring-1 ring-brand-200/80',
        staggerMs !== undefined && 'slide-stagger',
        className,
      )}
    >
      {children}
    </div>
  )
}

/** Framed container for bespoke slide illustrations. */
export function IllustrationFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx('rounded-2xl bg-brand-50/60 p-3 ring-1 ring-brand-200/70', className)}>
      {children}
    </div>
  )
}

/** Subtle citation or qualification note. */
export function SourceNote({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx('text-xs leading-snug text-brand-700', className)}>{children}</p>
}
