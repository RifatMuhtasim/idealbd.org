import { ArrowRight, Check, ChevronRight, MessageCircle, Phone, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { LOGO_MARK_SVG } from '../../brand'
import { FacebookIcon } from '../../components/ui/BrandIcons'
import { ButtonLink } from '../../components/ui/Button'
import { cx } from '../../components/ui/cx'
import { SCHOOL } from '../../data/content'
import { useLang } from '../../lang-context'
import type {
  BenefitsSlide,
  CoverSlide,
  CtaSlide,
  DeckUi,
  DiagramSlide,
  EvidenceSlide,
  OverviewSlide,
  PointsSlide,
  PolicySlide,
  StatementSlide,
  StorySlide,
  TeamSlide,
} from '../slides'
import { DeckIconBadge } from './SlideFrame'
import { TINTS } from './tints'

type P<S> = { slide: S; ui: DeckUi }

/** Grows to fill the slide body and centres its content vertically on the stage. */
function Body({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx('flex flex-1 flex-col justify-center gap-5 @4xl:gap-6', className)}>{children}</div>
}

function Source({ ui, children }: { ui: DeckUi; children: ReactNode }) {
  return (
    <p className="mt-2 text-xs leading-snug text-brand-700">
      <span className="font-semibold">{ui.sourceLabel}:</span> {children}
    </p>
  )
}

/* ------------------------------------------------------------------ 1. Cover */

/** Two overlapping circles: thinks like a scientist × creates like an artist = Einzo. */
export function EinzoDiagram({ venn }: { venn: CoverSlide['venn'] }) {
  return (
    <svg viewBox="0 0 420 330" role="img" aria-label={`${venn.science} × ${venn.art} = ${venn.child}`} className="h-auto w-full max-w-md">
      <circle cx="150" cy="150" r="118" className="fill-sky/15 stroke-sky" strokeWidth="2" />
      <circle cx="270" cy="150" r="118" className="fill-coral/12 stroke-coral" strokeWidth="2" />
      {/* Atom: the scientist side */}
      <g className="stroke-brand-700" fill="none" strokeWidth="2" transform="translate(98 150)">
        <ellipse cx="0" cy="0" rx="30" ry="11" />
        <ellipse cx="0" cy="0" rx="30" ry="11" transform="rotate(60)" />
        <ellipse cx="0" cy="0" rx="30" ry="11" transform="rotate(-60)" />
        <circle cx="0" cy="0" r="4" className="fill-brand-700" />
      </g>
      {/* Brush stroke and paint dots: the artist side */}
      <g transform="translate(322 150)">
        <path d="M-26 14 C -12 -14, 10 18, 26 -12" className="stroke-brand-700" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="-18" cy="-16" r="5" className="fill-sun" />
        <circle cx="0" cy="-22" r="5" className="fill-coral" />
        <circle cx="18" cy="-16" r="5" className="fill-leaf" />
      </g>
      {/* Centre: the child */}
      <circle cx="210" cy="150" r="40" className="fill-white stroke-brand-700" strokeWidth="2" />
      <text x="210" y="157" textAnchor="middle" className="fill-ink font-display text-[20px] font-bold">
        {venn.child}
      </text>
      <text x="120" y="310" textAnchor="middle" className="fill-brand-800 text-[15px] font-semibold">
        {venn.science}
      </text>
      <text x="300" y="310" textAnchor="middle" className="fill-brand-800 text-[15px] font-semibold">
        {venn.art}
      </text>
    </svg>
  )
}

export function CoverLayout({ slide }: P<CoverSlide>) {
  return (
    <div className="relative flex flex-1 flex-col justify-center overflow-hidden bg-linear-to-br from-brand-50 via-white to-accent-50/60 px-5 pt-20 pb-6 @4xl:px-16 @4xl:pt-10">
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-sky/10" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-sun/10" />
      <div className="relative grid items-center gap-8 @4xl:grid-cols-[1.25fr_1fr] @4xl:gap-12">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-brand-800 ring-1 ring-brand-200">
            <span aria-hidden className="h-2 w-2 rounded-full bg-accent" />
            {slide.eyebrow}
          </p>
          <h1 tabIndex={-1} className="mt-5 font-display text-[2.25rem] leading-[1.1] font-extrabold text-ink outline-none @4xl:text-[3.6rem]">
            {slide.title}
          </h1>
          <p className="mt-6 font-display text-xl font-bold text-brand-800 @4xl:text-2xl">{slide.tagline}</p>
          <p className="mt-1.5 max-w-xl text-lg text-ink/80 @4xl:text-xl">{slide.taglineSub}</p>
        </div>
        <div className="flex justify-center">
          <EinzoDiagram venn={slide.venn} />
        </div>
      </div>
      <div className="relative mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 @4xl:mt-10">
        <span className="rounded-xl bg-white px-4 py-2.5 font-display text-lg font-bold text-ink ring-1 ring-brand-200">{slide.partnerA}</span>
        <span aria-hidden className="text-2xl font-light text-brand-600">
          ×
        </span>
        <span className="inline-flex items-center gap-2.5 rounded-xl bg-white py-1.5 pr-4 pl-2 font-display text-lg font-bold text-ink ring-1 ring-brand-200">
          <img src={LOGO_MARK_SVG} alt="" width={40} height={40} className="h-10 w-10" />
          {slide.partnerB}
        </span>
        <p className="w-full text-sm text-brand-700 @4xl:ml-2 @4xl:w-auto">{slide.note}</p>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ 2. At a glance */

/** The whole pitch on one slide: problem → solution → what a child gets from admission to IKS. */
export function OverviewLayout({ slide }: P<OverviewSlide>) {
  const coral = TINTS.coral
  const sky = TINTS.sky
  return (
    <Body className="gap-4 @4xl:gap-3">
      <div className="grid gap-4 @4xl:grid-cols-[1fr_1fr_1.75fr] @4xl:gap-7">
        {/* 1. Problem */}
        <section className={cx('relative rounded-2xl p-4 ring-1 @4xl:p-5', coral.soft, coral.ring)}>
          <div className="flex items-center gap-3">
            <DeckIconBadge icon="question" size="sm" className="bg-white" />
            <h2 className="font-display text-lg font-bold text-ink">{slide.problem.title}</h2>
          </div>
          <ul className="mt-3 space-y-2">
            {slide.problem.points.map((p) => (
              <li key={p} className="flex gap-2 leading-snug text-ink/85">
                <X aria-hidden className="mt-0.5 h-4.5 w-4.5 shrink-0 text-danger" />
                {p}
              </li>
            ))}
          </ul>
          <ArrowRight aria-hidden className="absolute top-1/2 -right-[1.4rem] z-10 hidden h-5 w-5 -translate-y-1/2 text-brand-500 @4xl:block" />
        </section>

        {/* 2. Solution */}
        <section className={cx('relative rounded-2xl p-4 ring-1 @4xl:p-5', sky.soft, sky.ring)}>
          <div className="flex items-center gap-3">
            <DeckIconBadge icon="sparkles" size="sm" className="bg-white" />
            <h2 className="font-display text-lg font-bold text-ink">{slide.solution.title}</h2>
          </div>
          <p className="mt-3 leading-snug font-semibold text-ink">{slide.solution.text}</p>
          <ul className="mt-3 space-y-1.5">
            {slide.solution.points.map((p) => (
              <li key={p} className="flex gap-2 text-sm leading-snug font-medium text-ink/85">
                <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-leaf-700" />
                {p}
              </li>
            ))}
          </ul>
          <ArrowRight aria-hidden className="absolute top-1/2 -right-[1.4rem] z-10 hidden h-5 w-5 -translate-y-1/2 text-brand-500 @4xl:block" />
        </section>

        {/* 3. What a child gets from admission to IKS */}
        <section className="relative overflow-hidden rounded-2xl bg-leaf-50 p-4 shadow-lg ring-2 shadow-leaf/10 ring-leaf/50">
          <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-leaf" />
          <div className="flex items-center gap-3">
            <DeckIconBadge icon="school" size="sm" className="bg-white" />
            <h2 className="font-display text-lg leading-snug font-extrabold text-ink @4xl:text-xl">{slide.benefits.title}</h2>
          </div>
          <ul className="mt-2 space-y-0.5 rounded-xl bg-white/80 px-2.5 py-1.5 ring-1 ring-leaf/40">
            {slide.benefits.services.map((b) => (
              <li key={b.title} className="flex items-center gap-2.5 text-sm leading-snug">
                <DeckIconBadge icon={b.icon} size="sm" className="h-7 w-7 rounded-lg" />
                <p>
                  <span className="font-bold text-ink">{b.title}</span>
                  <span className="text-ink/75"> · {b.text}</span>
                </p>
              </li>
            ))}
          </ul>
          <ul className="mt-2.5 grid gap-x-4 gap-y-1.5 @2xl:grid-cols-2">
            {slide.benefits.points.map((b) => (
              <li key={b.title} className="flex items-center gap-2.5">
                <DeckIconBadge icon={b.icon} size="sm" className="h-8 w-8 bg-white" />
                <p className="leading-snug font-semibold text-ink">{b.title}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="inline-flex items-center gap-2 rounded-2xl bg-accent-50 px-4 py-1.5 font-display @4xl:rounded-full font-bold text-accent-800 ring-1 ring-accent/40">
          <span aria-hidden className="h-2 w-2 rounded-full bg-accent" />
          {slide.admissionNote}
        </p>
      </div>
    </Body>
  )
}

/* ------------------------------------------------------------------ 3. Problem */

export function PointsLayout({ slide, ui }: P<PointsSlide>) {
  return (
    <Body className="@4xl:gap-4">
      <p className="max-w-4xl text-lg text-ink/80">{slide.intro}</p>
      <ul className="grid gap-4 @4xl:grid-cols-2 @4xl:gap-3">
        {slide.points.map((p) => (
          <li key={p.title} className="flex gap-4 rounded-2xl bg-brand-50/70 p-4 ring-1 ring-brand-100">
            <DeckIconBadge icon={p.icon} className="bg-white" />
            <div>
              <h2 className="font-display text-lg font-bold text-ink">{p.title}</h2>
              <p className="mt-1 leading-snug text-ink/80">{p.text}</p>
              <Source ui={ui}>{p.source}</Source>
            </div>
          </li>
        ))}
      </ul>
      <p className="rounded-2xl border-l-4 border-accent bg-accent-50 px-5 py-3.5 font-semibold text-accent-800">{slide.closing}</p>
    </Body>
  )
}

/* ------------------------------------------------------------------ 4. Solution */

export function StatementLayout({ slide }: P<StatementSlide>) {
  return (
    <Body className="items-start">
      <div aria-hidden className="h-1.5 w-16 rounded-full bg-accent" />
      <p className="max-w-5xl font-display text-[1.75rem] leading-tight font-extrabold text-ink @4xl:text-[2.6rem]">{slide.headline}</p>
      <p className="max-w-4xl text-lg text-ink/80 @4xl:text-xl">{slide.sub}</p>
      <ul className="mt-2 flex flex-wrap gap-3">
        {slide.chips.map((c) => (
          <li key={c} className="inline-flex items-center gap-2 rounded-full bg-leaf-50 px-4 py-2 font-semibold text-leaf-700 ring-1 ring-leaf/30">
            <Check aria-hidden className="h-4 w-4" />
            {c}
          </li>
        ))}
      </ul>
    </Body>
  )
}

/* ------------------------------------------------------------------ 5. Evidence */

export function EvidenceLayout({ slide, ui }: P<EvidenceSlide>) {
  return (
    <Body className="gap-4 @4xl:gap-5">
      <div>
        <h2 className="eyebrow text-brand-700">{slide.researchTitle}</h2>
        <ul className="mt-2.5 grid gap-3 @4xl:grid-cols-3">
          {slide.studies.map((s) => (
            <li key={s.source} className="rounded-2xl bg-brand-50/70 p-4 ring-1 ring-brand-100">
              <p className="leading-snug text-ink/85">{s.finding}</p>
              <Source ui={ui}>{s.source}</Source>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="eyebrow text-brand-700">{slide.measureTitle}</h2>
        <ol className="relative mt-3 grid gap-3 @4xl:grid-cols-4 @4xl:gap-4">
          <span aria-hidden className="absolute top-[0.6rem] right-[12.5%] left-[12.5%] hidden h-0.5 bg-brand-200 @4xl:block" />
          {slide.waves.map((w, i) => (
            <li key={w.label} className="relative flex gap-3 @4xl:flex-col @4xl:items-center @4xl:text-center">
              <span
                aria-hidden
                className={cx('relative mt-0.5 h-5 w-5 shrink-0 rounded-full border-4 border-white ring-2', i === 0 ? 'bg-brand-700 ring-brand-700' : 'bg-white ring-brand-400')}
              />
              <div className="@4xl:mt-1">
                <p className="font-display font-bold text-ink">{w.label}</p>
                <p className="text-sm font-semibold text-brand-800">{w.when}</p>
                <p className="text-sm leading-snug text-ink/75">{w.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="grid gap-3 @4xl:grid-cols-2 @4xl:gap-5">
        <ul className="flex flex-wrap gap-2" aria-label={slide.measureTitle}>
          {slide.safeguards.map((s) => (
            <li key={s} className="inline-flex items-center gap-1.5 rounded-full bg-leaf-50 px-3 py-1.5 text-sm font-semibold text-leaf-700 ring-1 ring-leaf/30">
              <Check aria-hidden className="h-4 w-4" />
              {s}
            </li>
          ))}
        </ul>
        <div>
          <h2 className="sr-only">{slide.whyTitle}</h2>
          <ul className="flex flex-wrap gap-2" aria-label={slide.whyTitle}>
            {slide.why.map((w) => (
              <li key={w} className="rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-brand-800 ring-1 ring-brand-200">
                {w}
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* TODO(research): hidden until the number of children taking part is known. */}
      {slide.participants && <p className="text-sm text-brand-700">{slide.participants}</p>}
    </Body>
  )
}

/* ------------------------------------------------------------------ 6. Story */

export function StoryLayout({ slide }: P<StorySlide>) {
  return (
    <Body>
      <div className="flex flex-col gap-2 @4xl:flex-row @4xl:items-center @4xl:gap-4">
        <p className="inline-flex w-fit items-center rounded-full bg-sun/20 px-3 py-1 text-sm font-semibold text-accent-800 ring-1 ring-sun/50">{slide.label}</p>
        <p className="text-lg text-ink/80">{slide.intro}</p>
      </div>
      <ol className="grid gap-3 @4xl:grid-cols-4 @4xl:gap-4">
        {slide.steps.map((s, i) => {
          const isSlip = s.icon === 'paper'
          return (
            <li
              key={s.title}
              className={cx(
                'relative flex flex-col rounded-2xl p-4 @4xl:p-5',
                isSlip ? 'border-2 border-dashed border-brand-300 bg-white' : 'bg-brand-50/70 ring-1 ring-brand-100',
              )}
            >
              <div className="flex items-center gap-3">
                <DeckIconBadge icon={s.icon} size="sm" className="bg-white" />
                <span className="text-sm font-bold text-brand-700">{i + 1}</span>
              </div>
              <h2 className="mt-3 font-display text-lg leading-snug font-bold text-ink">{s.title}</h2>
              <p className={cx('mt-1.5 leading-snug', isSlip ? 'font-display text-lg font-semibold text-brand-900' : 'text-ink/80')}>{s.text}</p>
              {i < slide.steps.length - 1 && (
                <ChevronRight aria-hidden className="absolute top-1/2 -right-4 z-10 hidden h-5 w-5 -translate-y-1/2 text-brand-400 @4xl:block" />
              )}
            </li>
          )
        })}
      </ol>
      <p className="rounded-2xl border-l-4 border-leaf bg-leaf-50 px-5 py-3.5 font-semibold text-leaf-700">{slide.closing}</p>
    </Body>
  )
}

/* ------------------------------------------------------------------ 7. System */

export function DiagramLayout({ slide, ui }: P<DiagramSlide>) {
  return (
    <Body className="gap-5 @4xl:gap-4">
      <div>
        <h2 className="eyebrow text-brand-700">{slide.flowTitle}</h2>
        <ol className="mt-3 grid grid-cols-2 gap-3 @2xl:grid-cols-3 @4xl:grid-cols-6 @4xl:gap-5">
          {slide.flow.map((f, i) => (
            <li key={f.title} className="relative rounded-2xl bg-white p-3.5 ring-1 ring-brand-200 @4xl:p-4">
              <div className="flex items-center gap-2">
                <DeckIconBadge icon={f.icon} size="sm" />
                <span className="font-display font-bold text-ink">{f.title}</span>
              </div>
              <p className="mt-2 text-sm leading-snug text-ink/80">{f.text}</p>
              {i < slide.flow.length - 1 && (
                <ArrowRight aria-hidden className="absolute top-1/2 -right-[1.1rem] z-10 hidden h-4 w-4 -translate-y-1/2 text-brand-500 @4xl:block" />
              )}
            </li>
          ))}
        </ol>
      </div>
      <div>
        <h2 className="eyebrow text-brand-700">{slide.piecesTitle}</h2>
        <ul className="mt-3 grid gap-3 @2xl:grid-cols-2 @4xl:grid-cols-5 @4xl:gap-4">
          {slide.pieces.map((p) => (
            <li key={p.title} className="rounded-2xl bg-brand-50/70 p-4 ring-1 ring-brand-100">
              <DeckIconBadge icon={p.icon} className="bg-white" />
              <h3 className="mt-3 font-display text-lg leading-snug font-bold text-ink">{p.title}</h3>
              <p className="mt-1 text-sm leading-snug text-ink/80">{p.text}</p>
              {p.todo && (
                <span className="mt-2 inline-block rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-brand-700 ring-1 ring-brand-200">
                  {ui.todoBadge}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Body>
  )
}

/* ------------------------------------------------------------------ 8–12. Policies */


export function PolicyLayout({ slide, ui }: P<PolicySlide>) {
  const tint = TINTS[slide.tint]
  return (
    <Body className="gap-4 @4xl:gap-5">
      <dl className="flex flex-wrap gap-2 text-sm">
        <div className={cx('inline-flex items-center gap-2 rounded-full px-3 py-1.5 ring-1', tint.soft, tint.ring)}>
          <dt className="font-bold whitespace-nowrap text-ink">{slide.number}</dt>
          <dd className="text-brand-900">
            <span className="sr-only">{ui.policy.anchor}: </span>
            {slide.anchor}
          </dd>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 ring-1 ring-brand-200">
          <dt className="font-semibold text-brand-700">{ui.policy.classes}</dt>
          <dd className="font-semibold text-ink">{slide.classes}</dd>
        </div>
      </dl>

      <div className="grid gap-4 @4xl:grid-cols-[1.15fr_1fr_1fr] @4xl:gap-5">
        <div className="rounded-2xl bg-white p-4 ring-1 ring-brand-200 @4xl:p-5">
          <h2 className="eyebrow text-brand-700">{ui.policy.how}</h2>
          <ol className="mt-3 space-y-3">
            {slide.steps.map((s, i) => (
              <li key={s} className="flex gap-3">
                <span aria-hidden className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-700 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span className="leading-snug text-ink/85">{s}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex-1 rounded-2xl bg-leaf-50 p-4 ring-1 ring-leaf/30">
            <h2 className="eyebrow text-leaf-700">{ui.policy.aiDoes}</h2>
            <ul className="mt-2 space-y-1.5">
              {slide.aiDoes.map((s) => (
                <li key={s} className="flex gap-2 leading-snug text-ink/85">
                  <Check aria-hidden className="mt-0.5 h-4.5 w-4.5 shrink-0 text-leaf-700" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1 rounded-2xl bg-brand-50 p-4 ring-1 ring-brand-200">
            <h2 className="eyebrow text-brand-800">{ui.policy.aiNever}</h2>
            <ul className="mt-2 space-y-1.5">
              {slide.aiNever.map((s) => (
                <li key={s} className="flex gap-2 leading-snug text-ink/85">
                  <X aria-hidden className="mt-0.5 h-4.5 w-4.5 shrink-0 text-danger" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={cx('relative overflow-hidden rounded-2xl p-4 ring-1 @4xl:p-5', tint.soft, tint.ring)}>
          <span aria-hidden className={cx('absolute inset-x-0 top-0 h-1', tint.bar)} />
          <div className="flex items-center gap-3">
            <DeckIconBadge icon={slide.icon} className="bg-white" />
            <h2 className="font-display text-lg leading-snug font-bold text-ink">{ui.policy.forChild}</h2>
          </div>
          <ul className="mt-3 space-y-2.5">
            {slide.forChild.map((s) => (
              <li key={s} className="flex gap-2 leading-snug font-medium text-ink">
                <Check aria-hidden className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-800" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Body>
  )
}

/* ------------------------------------------------------------------ 13. Benefits */

export function BenefitsLayout({ slide }: P<BenefitsSlide>) {
  return (
    <Body className="gap-4 @4xl:gap-3">
      <p className="text-lg text-ink/80">{slide.intro}</p>
      <ul className="grid gap-3 @2xl:grid-cols-2 @4xl:grid-cols-4">
        {slide.points.map((p) => (
          <li key={p.title} className="flex gap-3 rounded-2xl bg-brand-50/70 p-3.5 ring-1 ring-brand-100">
            <DeckIconBadge icon={p.icon} size="sm" className="bg-white" />
            <div>
              <h2 className="font-display text-lg leading-snug font-bold text-ink @4xl:text-base">{p.title}</h2>
              <p className="mt-1 leading-snug text-ink/80 @4xl:text-sm">{p.text}</p>
            </div>
          </li>
        ))}
        <li className="flex flex-col justify-center gap-2 rounded-2xl border border-dashed border-brand-300 p-4 text-sm leading-snug text-brand-800 @2xl:col-span-2 @4xl:col-span-4 @4xl:flex-row @4xl:gap-6 @4xl:px-5 @4xl:py-2.5">
          <p>{slide.goalNote}</p>
          <p>{slide.fairNote}</p>
        </li>
      </ul>
    </Body>
  )
}

/* ------------------------------------------------------------------ 14. Team */

/** Leading titles that are not part of the name ("MD Azizul…" → "AH", not "MA"). */
const NAME_TITLES = new Set(['md', 'md.', 'mohd', 'mohd.', 'মো.', 'মোঃ'])

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .filter((w, i) => i > 0 || !NAME_TITLES.has(w.toLowerCase()))
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
}

export function TeamLayout({ slide }: P<TeamSlide>) {
  return (
    <Body>
      <div className="grid gap-6 @4xl:grid-cols-[1fr_1.1fr] @4xl:gap-10">
        <ul className="space-y-3">
          {slide.people.map((p, i) => (
            <li key={p.name} className="flex items-center gap-4 rounded-2xl bg-brand-50/70 p-4 ring-1 ring-brand-100">
              <span
                aria-hidden
                className={cx(
                  'flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-display text-lg font-bold',
                  i === 0 ? 'bg-brand-700 text-white' : 'bg-white text-brand-800 ring-1 ring-brand-200',
                )}
              >
                {initials(p.name)}
              </span>
              <div>
                <p className="text-sm font-semibold text-brand-700">{p.role}</p>
                <p className="font-display text-lg leading-snug font-bold text-ink">{p.name}</p>
                <p className="text-sm text-ink/75">{p.position}</p>
              </div>
            </li>
          ))}
        </ul>
        <div>
          <h2 className="eyebrow text-brand-700">{slide.principlesTitle}</h2>
          <ul className="mt-3 space-y-2.5">
            {slide.principles.map((p) => (
              <li key={p.title} className="flex gap-3">
                <span aria-hidden className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf-50 ring-1 ring-leaf/40">
                  <Check className="h-3.5 w-3.5 text-leaf-700" />
                </span>
                <p className="leading-snug text-ink/85">
                  <span className="font-bold text-ink">{p.title}:</span> {p.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Body>
  )
}

/* ------------------------------------------------------------------ 15. Call to action */

export function CtaLayout({ slide }: P<CtaSlide>) {
  const { t } = useLang()
  return (
    <Body>
      <div className="grid items-center gap-8 @4xl:grid-cols-[1.4fr_auto] @4xl:gap-14">
        <div>
          <p className="font-display text-[1.75rem] leading-tight font-extrabold text-ink @4xl:text-[2.4rem]">{slide.headline}</p>
          <p className="mt-3 max-w-xl text-lg text-ink/80">{slide.sub}</p>
          <ButtonLink to="/admission" size="lg" wrap className="mt-6" icon={<ArrowRight aria-hidden className="order-last h-5 w-5" />}>
            {slide.button}
          </ButtonLink>
          <div className="mt-7">
            <h2 className="eyebrow text-brand-700">{slide.contactTitle}</h2>
            <ul className="mt-2.5 flex flex-wrap gap-2.5">
              <li>
                <ButtonLink to={SCHOOL.phoneHref} variant="secondary" size="sm" icon={<Phone aria-hidden className="h-4.5 w-4.5" />}>
                  {t.school.phone}
                </ButtonLink>
              </li>
              <li>
                <ButtonLink to={SCHOOL.whatsappUrl} external variant="secondary" size="sm" icon={<MessageCircle aria-hidden className="h-4.5 w-4.5" />}>
                  {t.common.whatsapp}
                </ButtonLink>
              </li>
              <li>
                <ButtonLink to={SCHOOL.facebookUrl} external variant="secondary" size="sm" icon={<FacebookIcon aria-hidden className="h-4.5 w-4.5" />}>
                  {t.common.facebook}
                </ButtonLink>
              </li>
            </ul>
          </div>
        </div>
        <div className="mx-auto w-full max-w-xs rounded-3xl bg-white p-6 text-center shadow-xl ring-1 shadow-brand-900/10 ring-brand-200">
          <img src={LOGO_MARK_SVG} alt="" width={44} height={44} className="mx-auto h-11 w-11" />
          <img src="/admission-qr.png" alt={slide.qrAlt} width={192} height={192} className="mx-auto mt-3 w-44" />
          <p className="mt-3 font-display text-lg font-bold text-ink">{slide.qrTitle}</p>
          <p className="mt-0.5 text-sm text-ink/75">{slide.qrText}</p>
        </div>
      </div>
    </Body>
  )
}
