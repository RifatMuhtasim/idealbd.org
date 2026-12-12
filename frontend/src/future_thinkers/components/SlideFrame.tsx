import { forwardRef, type ReactNode } from 'react'
import { LOGO_MARK_SVG } from '../../brand'
import { cx } from '../../components/ui/cx'
import type { DeckIcon, DeckUi, SlideKey } from '../slides'
import { DECK_ICONS } from './icons'

type Props = {
  ui: DeckUi
  eyebrow: string
  title: string
  /** e.g. "2 of 9" */
  label: string
  /** Slide kind drives subtle per-slide gradient & ambient shape harmony. */
  slideKind?: SlideKey
  /** Cover draws its own hero heading. */
  bare?: boolean
  className?: string
  children: ReactNode
}

const SLIDE_CANVAS_GRADIENTS: Record<SlideKey, string> = {
  cover: 'from-[#eef3fb] via-[#f9fafd] to-[#fdf6e7]',
  problem: 'from-[#f1f4fa] via-[#f9fafc] to-[#fdf3f2]',
  solution: 'from-[#eef6fb] via-[#fafbfd] to-[#eff8f3]',
  fatherStory: 'from-[#eef1f8] via-[#f9fafc] to-[#fef6e6]',
  atomicStory: 'from-[#eff7f4] via-[#fafbfd] to-[#fdf6e7]',
  pillars: 'from-[#f0f4fa] via-[#fafbfe] to-[#f4f7fc]',
  schoolBenefits: 'from-[#eff7f3] via-[#fafcfd] to-[#eef5fb]',
  researchFaq: 'from-[#eef3fa] via-[#f9fbfd] to-[#eff8f3]',
  cta: 'from-[#eef4fb] via-[#fcfbfd] to-[#fef5e2]',
}

const SLIDE_ORB_COLORS: Record<SlideKey, { primary: string; secondary: string; tertiary: string }> = {
  cover: { primary: 'bg-sky/22', secondary: 'bg-accent/20', tertiary: 'bg-leaf/14' },
  problem: { primary: 'bg-coral/16', secondary: 'bg-sky/18', tertiary: 'bg-accent/14' },
  solution: { primary: 'bg-sky/20', secondary: 'bg-leaf/18', tertiary: 'bg-accent/15' },
  fatherStory: { primary: 'bg-brand-400/18', secondary: 'bg-accent/22', tertiary: 'bg-sky/16' },
  atomicStory: { primary: 'bg-leaf/20', secondary: 'bg-accent/20', tertiary: 'bg-sky/16' },
  pillars: { primary: 'bg-sky/18', secondary: 'bg-accent/16', tertiary: 'bg-leaf/14' },
  schoolBenefits: { primary: 'bg-leaf/20', secondary: 'bg-sky/18', tertiary: 'bg-accent/14' },
  researchFaq: { primary: 'bg-sky/18', secondary: 'bg-leaf/20', tertiary: 'bg-brand-400/14' },
  cta: { primary: 'bg-accent/24', secondary: 'bg-sky/20', tertiary: 'bg-leaf/15' },
}

/** Layered editorial gradient canvas with ambient glow orbs and subtle geometric vector shapes. */
function SlideBackdrop({ kind = 'problem' }: { kind?: SlideKey }) {
  const gradient = SLIDE_CANVAS_GRADIENTS[kind]
  const orbs = SLIDE_ORB_COLORS[kind]

  return (
    <div aria-hidden className={cx('pointer-events-none absolute inset-0 overflow-hidden bg-linear-to-br', gradient)}>
      {/* Ambient gradient mesh orbs */}
      <div className={cx('absolute -top-28 -right-24 h-88 w-88 rounded-full blur-3xl', orbs.primary)} />
      <div className={cx('absolute -bottom-32 -left-24 h-96 w-96 rounded-full blur-3xl', orbs.secondary)} />
      <div className={cx('absolute top-1/3 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full blur-3xl', orbs.tertiary)} />

      {/* Masked architectural dot grid */}
      <div className="bg-dots absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_75%_25%,black_15%,transparent_75%)]" />

      {/* Crisp geometric background shapes (orbital arcs & subtle floating accents) */}
      <svg
        viewBox="0 0 1280 720"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-55"
      >
        <defs>
          <linearGradient id="bg-arc-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4cc9f0" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#8a8b9c" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#e0a93b" stopOpacity="0.26" />
          </linearGradient>
        </defs>

        {/* Top-right concentric architectural rings */}
        <circle cx="1180" cy="70" r="210" fill="none" stroke="url(#bg-arc-grad)" strokeWidth="1.2" />
        <circle cx="1180" cy="70" r="150" fill="none" stroke="url(#bg-arc-grad)" strokeWidth="1" strokeDasharray="5 7" />

        {/* Bottom-left subtle sweeping arc */}
        <circle cx="80" cy="680" r="240" fill="none" stroke="url(#bg-arc-grad)" strokeWidth="1.2" />

        {/* Subtle floating geometric shapes */}
        <rect
          x="1095"
          y="535"
          width="28"
          height="28"
          rx="7"
          transform="rotate(18 1109 549)"
          fill="none"
          className="stroke-brand-300/60"
          strokeWidth="1.4"
        />
        <circle cx="64" cy="148" r="6" className="fill-sky/25" />
        <circle cx="1212" cy="390" r="5" className="fill-accent/30" />
        <path
          d="M1140 165 L1144 173 L1152 177 L1144 181 L1140 189 L1136 181 L1128 177 L1136 173 Z"
          className="fill-accent/30"
        />
      </svg>
    </div>
  )
}

/**
 * Shared slide shell with layered gradient backdrop, eyebrow, slide title (only h1 in view),
 * content area, and consistent IKS × Tablab Research footer.
 */
const SlideFrame = forwardRef<HTMLElement, Props>(function SlideFrame(
  { ui, eyebrow, title, label, slideKind = 'problem', bare, className, children },
  ref,
) {
  return (
    <section
      ref={ref}
      aria-roledescription="slide"
      aria-label={label}
      className={cx('@container relative flex flex-1 flex-col overflow-hidden bg-[#f7f9fc]', className)}
    >
      <SlideBackdrop kind={slideKind} />

      {!bare && (
        <header className="relative z-10 px-5 pt-16 @2xl:px-10 @4xl:px-14 @4xl:pt-13 @4xl:pr-64">
          <EyebrowLabel text={`${ui.deckLabel} · ${eyebrow}`} />
          <h1
            tabIndex={-1}
            className="mt-1.5 font-display text-[1.6rem] leading-[1.16] font-extrabold tracking-tight text-ink outline-none @2xl:text-[1.9rem] @4xl:text-[2.1rem]"
          >
            {title}
          </h1>
        </header>
      )}

      <div className={cx('relative z-10 flex min-h-0 flex-1 flex-col', !bare && 'px-5 py-3.5 @2xl:px-10 @4xl:px-14 @4xl:pt-2.5 @4xl:pb-2')}>
        {children}
      </div>

      <footer className="relative z-10 flex items-center gap-2.5 border-t border-brand-100/80 bg-surface/60 px-5 pt-2.5 pb-20 text-xs font-medium text-brand-700 @2xl:px-10 @4xl:border-t-0 @4xl:bg-transparent @4xl:px-14 @4xl:pt-1 @4xl:pb-4.5 @4xl:pr-[28rem] @4xl:text-sm">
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
        'rounded-2xl bg-surface/80 p-4 ring-1 ring-brand-200/70',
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
    <div className={cx('rounded-2xl bg-linear-to-br from-brand-50/70 via-white to-accent-50/35 p-3 ring-1 ring-brand-200/60', className)}>
      {children}
    </div>
  )
}

/** Subtle citation or qualification note. */
export function SourceNote({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx('text-xs leading-snug text-brand-700', className)}>{children}</p>
}
