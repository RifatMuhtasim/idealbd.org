import { ArrowRight, ChevronRight, ExternalLink, QrCode, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router'
import { LOGO_MARK_SVG } from '../../brand'
import { ButtonLink } from '../../components/ui/Button'
import { cx } from '../../components/ui/cx'
import { useLang } from '../../lang-context'
import { PAGE_PATH } from '../outline'
import type {
  AtomicStorySlide,
  CoverSlide,
  CtaSlide,
  FatherStorySlide,
  PillarsSlide,
  ProblemSlide,
  ResearchFaqSlide,
  SchoolBenefitsSlide,
  SolutionSlide,
} from '../slides'
import { GrowthWheel } from './GrowthWheel'
import {
  BalanceCycleSvg,
  ClassroomChallengeSvg,
  EinzoDiagram,
  PillarVignetteSvg,
  SakibAvatar,
  TodayVisualSvg,
  YesterdayVisualSvg,
} from './illustrations'
import {
  DeckIconBadge,
  IllustrationFrame,
  SectionLabel,
  SourceNote,
  SupportCard,
} from './SlideFrame'
import { TINTS } from './tints'

type P<S> = { slide: S }

/* ------------------------------------------------------------------ 1. Cover: The Promise */

export function CoverLayout({ slide }: P<CoverSlide>) {
  return (
    <div className="relative flex flex-1 flex-col justify-center overflow-hidden bg-linear-to-br from-brand-50 via-white to-accent-50/55 px-5 pt-18 pb-5 @2xl:px-10 @4xl:px-14 @4xl:pt-14 @4xl:pb-4">
      <div aria-hidden className="bg-dots pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(circle_at_70%_35%,black_25%,transparent_80%)]" />
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-sky/10" />
      <div aria-hidden className="pointer-events-none absolute -bottom-28 left-1/4 h-64 w-64 rounded-full bg-sun/10" />

      <div className="relative grid items-center gap-8 @2xl:grid-cols-[1.15fr_0.95fr] @4xl:gap-12">
        <div className="slide-stagger" style={{ ['--stagger' as string]: '0ms' }}>
          <div className="inline-flex items-center gap-2.5 text-xs font-bold tracking-wide text-brand-700 @4xl:text-sm">
            <img src={LOGO_MARK_SVG} alt="" width={24} height={24} className="h-6 w-6 shrink-0" />
            <span>{slide.eyebrow}</span>
          </div>

          <h1
            tabIndex={-1}
            className="mt-4 font-display text-[2.1rem] leading-[1.1] font-extrabold text-ink outline-none @2xl:text-[2.65rem] @4xl:text-[3.35rem]"
          >
            {slide.title}
          </h1>

          <p className="mt-4 inline-flex items-center gap-2 rounded-xl bg-accent-50 px-3.5 py-1.5 font-display text-lg font-bold text-accent-800 ring-1 ring-accent/40 @4xl:text-xl">
            {slide.tagline}
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/85 @4xl:text-xl">{slide.subtitle}</p>

          <div className="mt-7 border-t border-brand-200/80 pt-4">
            <p className="text-xs font-semibold text-brand-700 @4xl:text-sm">{slide.partnerLine}</p>
          </div>
        </div>

        <div className="slide-stagger flex flex-col items-center gap-3" style={{ ['--stagger' as string]: '100ms' }}>
          <EinzoDiagram venn={slide.venn} />
          {slide.schoolPhoto && (
            <img
              src={slide.schoolPhoto.src}
              width={slide.schoolPhoto.width}
              height={slide.schoolPhoto.height}
              alt={slide.schoolPhoto.alt}
              loading="lazy"
              className="h-24 w-full rounded-2xl object-cover ring-1 ring-brand-200"
            />
          )}
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ 2. The Problem */

export function ProblemLayout({ slide }: P<ProblemSlide>) {
  return (
    <div className="flex flex-1 flex-col justify-center gap-4 @4xl:gap-4">
      <p className="max-w-4xl text-sm leading-relaxed text-ink/80 @4xl:text-base">{slide.intro}</p>

      <div className="grid items-stretch gap-5 @2xl:grid-cols-[1fr_1.1fr]">
        {/* Left: Dominant animated classroom illustration */}
        <div className="slide-stagger flex flex-col" style={{ ['--stagger' as string]: '0ms' }}>
          <IllustrationFrame className="flex flex-1 items-center justify-center p-3">
            <ClassroomChallengeSvg className="max-h-72 w-auto" />
          </IllustrationFrame>
        </div>

        {/* Right: Three supportive problem cards */}
        <ul className="flex flex-col justify-between gap-3">
          {slide.cards.map((card, i) => (
            <li
              key={card.title}
              style={{ ['--stagger' as string]: `${(i + 1) * 35}ms` }}
              className="slide-stagger flex flex-1 items-start gap-3.5 rounded-2xl bg-surface p-3.5 ring-1 ring-brand-200/80"
            >
              <DeckIconBadge icon={card.icon} className="bg-white" size="sm" />
              <div className="min-w-0">
                <h2 className="font-display text-base font-bold text-ink @4xl:text-[1.0625rem]">{card.title}</h2>
                <p className="mt-0.5 text-sm leading-snug text-ink/80">{card.text}</p>
                {card.note && <SourceNote className="mt-1">{card.note}</SourceNote>}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <p className="rounded-xl border-l-4 border-accent bg-accent-50 px-4 py-2.5 text-sm font-semibold text-accent-800 @4xl:text-base">
        {slide.bottomMessage}
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ 3. Our Philosophy: A Better Balance */

export function SolutionLayout({ slide }: P<SolutionSlide>) {
  const { lang } = useLang()
  const stepShort: [string, string, string] =
    lang === 'bn'
      ? ['শেখা ও খেলা', 'শিক্ষকের যাচাই', 'পরের সঠিক ধাপ']
      : ['Learn & Explore', 'Teacher Reviews', 'Next Step']
  const centerLabel = lang === 'bn' ? 'শিক্ষকই প্রধান' : 'Teacher in Charge'

  return (
    <div className="flex flex-1 flex-col justify-center gap-3">
      <p className="max-w-4xl text-sm leading-snug text-ink/80 @4xl:text-base">{slide.intro}</p>

      <div className="grid items-center gap-4 @2xl:grid-cols-[1.02fr_0.98fr]">
        {/* Left: Three core principles */}
        <ul className="space-y-2.5">
          {slide.principles.map((p, i) => (
            <li
              key={p.title}
              style={{ ['--stagger' as string]: `${i * 35}ms` }}
              className="slide-stagger flex items-start gap-3.5 rounded-2xl bg-surface p-3.5 ring-1 ring-brand-200/80"
            >
              <DeckIconBadge
                icon={p.icon}
                size="sm"
                className={i === 1 ? 'bg-leaf-50 text-leaf-700 ring-leaf/40' : 'bg-white'}
              />
              <div>
                <h2 className="font-display text-base font-bold text-ink @4xl:text-[1.0625rem]">{p.title}</h2>
                <p className="mt-0.5 text-sm leading-snug text-ink/80">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>

        {/* Right: Circular diagram + clean 3-step explanation */}
        <div className="slide-stagger flex flex-col gap-2.5 rounded-2xl bg-brand-50/60 p-3.5 ring-1 ring-brand-200/80" style={{ ['--stagger' as string]: '80ms' }}>
          <SectionLabel>{slide.processTitle}</SectionLabel>
          <BalanceCycleSvg labels={stepShort} centerLabel={centerLabel} className="mx-auto max-h-44" />
          <ol className="grid gap-2 @2xl:grid-cols-3">
            {slide.steps.map((s) => (
              <li key={s.step} className="rounded-xl bg-white px-2.5 py-2 ring-1 ring-brand-200/80">
                <p className="text-[10px] font-bold tracking-wide text-brand-700 uppercase">{s.step}</p>
                <p className="mt-0.5 font-display text-xs font-bold text-ink @4xl:text-[13px]">{s.title}</p>
                <p className="mt-0.5 text-[11px] leading-[1.3] text-ink/75">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ 4. Sakib's Father's Story: Why Change? */

export function FatherStoryLayout({ slide }: P<FatherStorySlide>) {
  return (
    <div className="flex flex-1 flex-col justify-center gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm leading-snug text-ink/85 @4xl:text-[15px]">{slide.storyIntro}</p>
        <span className="inline-flex items-center gap-2 rounded-full bg-accent-50 px-3 py-0.5 text-xs font-semibold text-accent-800 ring-1 ring-accent/40">
          {slide.narrativeLabel}
        </span>
      </div>

      {/* Two-panel generational contrast: Father's linear path vs Today's technological world */}
      <div className="grid items-stretch gap-2.5 @2xl:grid-cols-[1.24fr_0.96fr]">
        {/* Left: Sakib's father's linear learning steps */}
        <SupportCard staggerMs={0} className="flex flex-col justify-between gap-1.5 bg-brand-50/75 p-2.5">
          <div className="flex items-center gap-2.5">
            <div className="hidden w-20 shrink-0 sm:block">
              <YesterdayVisualSvg />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-base font-bold text-brand-900 @4xl:text-[17px]">{slide.leftPanel.era}</h2>
              <p className="mt-0.5 text-xs leading-snug text-brand-700">{slide.leftPanel.caption}</p>
            </div>
          </div>

          <ol className="grid gap-1.5 sm:grid-cols-2 @4xl:grid-cols-4">
            {slide.leftPanel.linearSteps.map((s, i) => {
              const isHighlight = !!s.highlight
              return (
                <li
                  key={s.step}
                  className={cx(
                    'relative flex flex-col justify-between rounded-xl bg-white p-2 ring-1',
                    isHighlight ? 'ring-2 ring-accent/80 shadow-xs' : 'ring-brand-200',
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={cx(
                          'inline-flex h-5 items-center justify-center rounded-md px-1.5 text-[10px] font-extrabold tabular-nums',
                          isHighlight ? 'bg-accent-50 text-accent-800 ring-1 ring-accent/40' : 'bg-brand-100 text-brand-800',
                        )}
                      >
                        {s.step}
                      </span>
                      <DeckIconBadge
                        icon={s.icon}
                        size="xs"
                        className={isHighlight ? 'bg-accent-50 text-accent-800 ring-accent/40' : 'bg-brand-50'}
                      />
                    </div>
                    <h3 className="mt-1 font-display text-xs leading-tight font-bold text-ink">{s.title}</h3>
                    <p className="mt-0.5 text-[11px] leading-[1.3] text-ink/75">{s.detail}</p>
                  </div>
                  {s.highlight && (
                    <span className="mt-1 inline-block w-fit rounded-full bg-accent-50 px-1.5 py-0.5 text-[10px] font-bold text-accent-800 ring-1 ring-accent/40">
                      {s.highlight}
                    </span>
                  )}
                  {i < slide.leftPanel.linearSteps.length - 1 && (
                    <ChevronRight
                      aria-hidden
                      className="absolute top-1/2 -right-2 z-10 hidden h-3.5 w-3.5 -translate-y-1/2 text-brand-400 @4xl:block"
                    />
                  )}
                </li>
              )
            })}
          </ol>

          <p className="rounded-xl bg-white/85 px-2.5 py-1.5 text-xs leading-snug font-medium text-brand-800 ring-1 ring-brand-200/80">
            {slide.leftPanel.footnote}
          </p>
        </SupportCard>

        {/* Right: Sakib's technological world today */}
        <SupportCard staggerMs={45} className="flex flex-col justify-between gap-1.5 bg-accent-50/45 p-2.5 ring-accent/40">
          <div className="flex items-center gap-2.5">
            <div className="hidden w-20 shrink-0 sm:block">
              <TodayVisualSvg />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-base font-bold text-ink @4xl:text-[17px]">{slide.rightPanel.era}</h2>
              <p className="mt-0.5 text-xs leading-snug text-brand-700">{slide.rightPanel.caption}</p>
            </div>
          </div>

          <ul className="flex flex-wrap gap-1.5">
            {slide.rightPanel.items.map((item) => (
              <li
                key={item}
                className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-brand-900 ring-1 ring-accent/40"
              >
                {item}
              </li>
            ))}
          </ul>

          <p className="rounded-xl bg-white/90 px-2.5 py-1.5 text-xs leading-snug font-semibold text-ink/85 ring-1 ring-accent/35">
            {slide.rightPanel.insight}
          </p>
        </SupportCard>
      </div>

      {/* Central reflective question */}
      <blockquote
        style={{ ['--stagger' as string]: '90ms' }}
        className="slide-stagger flex items-center gap-3 rounded-2xl border-l-4 border-accent bg-white px-3.5 py-2 shadow-xs ring-1 ring-brand-200"
      >
        <SakibAvatar size={38} className="hidden sm:block" />
        <div>
          <p className="font-display text-base leading-snug font-bold text-ink @2xl:text-[1.0625rem]">
            {slide.centralQuestion}
          </p>
          <p className="mt-0.5 text-xs font-semibold text-brand-700 @4xl:text-sm">{slide.bottomBridge}</p>
        </div>
      </blockquote>
    </div>
  )
}

/* ------------------------------------------------------------------ 5. The 1% Growth Wheel (Sakib's Learning Journey) */

export function AtomicStoryLayout({ slide }: P<AtomicStorySlide>) {
  return <GrowthWheel slide={slide} />
}

/* ------------------------------------------------------------------ 6. Five Pillars: How Future Thinkers Works */

export function PillarsLayout({ slide }: P<PillarsSlide>) {
  return (
    <div className="flex flex-1 flex-col justify-center gap-4">
      <p className="max-w-4xl text-sm leading-relaxed text-ink/80 @4xl:text-base">{slide.subtitle}</p>

      <ul className="grid gap-3.5 @2xl:grid-cols-2 @4xl:grid-cols-5">
        {slide.pillars.map((p, i) => {
          const tint = TINTS[p.tint]
          return (
            <li
              key={p.id}
              style={{ ['--stagger' as string]: `${i * 40}ms` }}
              className="slide-stagger relative flex flex-col overflow-hidden rounded-2xl bg-white p-4 ring-1 ring-brand-200"
            >
              <span aria-hidden className={cx('absolute inset-x-0 top-0 h-1.5', tint.bar)} />
              <div className="flex items-center justify-between gap-2 pt-1">
                <DeckIconBadge icon={p.icon} size="sm" className={tint.soft} />
              </div>

              <div className="my-3 flex justify-center rounded-xl bg-surface py-2.5 ring-1 ring-brand-100">
                <PillarVignetteSvg id={p.id} />
              </div>

              <h2 className="font-display text-base leading-snug font-bold text-ink">{p.title}</h2>
              <p className="mt-1.5 flex-1 text-xs leading-relaxed text-ink/80 @4xl:text-[13px]">{p.benefit}</p>
              <p className="mt-3 border-t border-brand-100 pt-2 text-[11px] leading-snug font-semibold text-brand-700">
                {p.policyRef}
              </p>
            </li>
          )
        })}
      </ul>

      <p className="flex items-center gap-2 rounded-xl bg-leaf-50 px-4 py-2.5 text-xs font-semibold text-leaf-700 ring-1 ring-leaf/30 @4xl:text-sm">
        <ShieldCheck aria-hidden className="h-4 w-4 shrink-0" />
        <span>{slide.teacherNote}</span>
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ 7. Why Ideal Kindergarten School? */

export function SchoolBenefitsLayout({ slide }: P<SchoolBenefitsSlide>) {
  const { t } = useLang()
  const allServices = [...slide.services, ...slide.confirmedExtraServices]

  return (
    <div className="flex flex-1 flex-col justify-center gap-3">
      <div className="grid items-stretch gap-5 @2xl:grid-cols-2">
        {/* Section A: Parent communication & school services */}
        <div className="slide-stagger flex flex-col gap-2.5 rounded-2xl bg-surface p-4 ring-1 ring-brand-200/85" style={{ ['--stagger' as string]: '0ms' }}>
          <div className="flex items-center justify-between gap-2">
            <SectionLabel>{slide.servicesTitle}</SectionLabel>
            <img src={LOGO_MARK_SVG} alt="" width={24} height={24} className="h-6 w-6" />
          </div>

          <ul className="space-y-2">
            {allServices.map((item) => {
              const isLive = item.status === 'available'
              return (
                <li key={item.title} className="flex items-start gap-3 rounded-xl bg-white px-3 py-2 ring-1 ring-brand-100">
                  <DeckIconBadge
                    icon={item.icon}
                    size="xs"
                    className={isLive ? 'bg-leaf-50 text-leaf-700 ring-leaf/30' : 'bg-accent-50 text-accent-800 ring-accent/30'}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <h3 className="font-display text-sm font-bold text-ink">{item.title}</h3>
                      <span
                        className={cx(
                          'rounded-full px-2 py-0.5 text-[10px] font-bold',
                          isLive ? 'bg-leaf-50 text-leaf-700 ring-1 ring-leaf/30' : 'bg-accent-50 text-accent-800 ring-1 ring-accent/40',
                        )}
                      >
                        {item.statusLabel}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs leading-snug text-ink/80">{item.text}</p>
                  </div>
                </li>
              )
            })}
          </ul>

          {slide.campusPhoto && (
            <img
              src={slide.campusPhoto.src}
              width={slide.campusPhoto.width}
              height={slide.campusPhoto.height}
              alt={slide.campusPhoto.alt}
              loading="lazy"
              className="h-24 w-full rounded-xl object-cover ring-1 ring-brand-200"
            />
          )}
          {slide.parentTestimonial && (
            <blockquote className="rounded-xl bg-white p-3 text-xs text-ink/85 ring-1 ring-brand-200">
              “{slide.parentTestimonial.quote}” — <span className="font-semibold">{slide.parentTestimonial.name}</span>
            </blockquote>
          )}
        </div>

        {/* Section B: Learning environment & verified school contact bar */}
        <div className="slide-stagger flex flex-col justify-between gap-3 rounded-2xl bg-white p-4 ring-1 ring-brand-200" style={{ ['--stagger' as string]: '80ms' }}>
          <div>
            <SectionLabel>{slide.environmentTitle}</SectionLabel>
            <ul className="mt-3 space-y-3">
              {slide.environment.map((env) => (
                <li key={env.title} className="flex items-start gap-3">
                  <DeckIconBadge icon={env.icon} size="xs" className="mt-0.5 bg-brand-50" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-ink">{env.title}</h3>
                    <p className="text-xs leading-snug text-ink/80">{env.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-brand-700 px-4 py-2.5 text-xs text-white">
            <span className="font-semibold">{t.school.address}</span>
            <span className="font-bold tabular-nums">{t.school.phone}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ 8. Trust, Research, and Parent Questions */

export function ResearchFaqLayout({ slide }: P<ResearchFaqSlide>) {
  return (
    <div className="flex flex-1 flex-col justify-center gap-3.5">
      <p className="max-w-4xl text-sm leading-snug text-ink/80 @4xl:text-base">{slide.subtitle}</p>

      <div className="grid gap-4 @2xl:grid-cols-2">
        {/* Left: 4 verified research findings */}
        <div className="slide-stagger rounded-2xl bg-surface p-4 ring-1 ring-brand-200/85" style={{ ['--stagger' as string]: '0ms' }}>
          <SectionLabel>{slide.researchTitle}</SectionLabel>
          <ul className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
            {slide.findings.map((f) => (
              <li key={f.title} className="flex flex-col justify-between rounded-xl bg-white p-3 ring-1 ring-brand-100">
                <div>
                  <h3 className="font-display text-xs font-bold text-ink @4xl:text-[13px]">{f.title}</h3>
                  <p className="mt-1 text-xs leading-[1.4] text-ink/80">{f.summary}</p>
                </div>
                <SourceNote className="mt-1.5 font-semibold">{f.reference}</SourceNote>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: 4 clear parent assurances */}
        <div className="slide-stagger rounded-2xl bg-leaf-50/55 p-4 ring-1 ring-leaf/35" style={{ ['--stagger' as string]: '45ms' }}>
          <SectionLabel className="text-leaf-700">{slide.assurancesTitle}</SectionLabel>
          <ul className="mt-2.5 space-y-2">
            {slide.assurances.map((a) => (
              <li key={a.title} className="flex items-start gap-3 rounded-xl bg-white px-3 py-2.5 ring-1 ring-leaf/25">
                <DeckIconBadge icon={a.icon} size="xs" className="bg-leaf-50 text-leaf-700 ring-leaf/30" />
                <div>
                  <h3 className="font-display text-xs font-bold text-ink @4xl:text-[13px]">{a.title}</h3>
                  <p className="mt-0.5 text-xs leading-[1.4] text-ink/80">{a.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Single clean CTA link to full research page */}
      <div className="slide-stagger flex justify-end" style={{ ['--stagger' as string]: '90ms' }}>
        <Link
          to={PAGE_PATH}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-50 px-4 py-2 text-xs font-bold text-brand-800 ring-1 ring-brand-200 transition-colors hover:bg-brand-100 focus-visible:outline-2 focus-visible:outline-brand-500 @4xl:text-sm"
        >
          <span>{slide.researchLinkLabel}</span>
          <ExternalLink aria-hidden className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ 9. Admission: Call to Action */

export function CtaLayout({ slide }: P<CtaSlide>) {
  const { t } = useLang()

  return (
    <div className="flex flex-1 flex-col justify-center">
      <div className="grid items-center gap-8 @2xl:grid-cols-[1.2fr_0.8fr] @4xl:gap-12">
        <div className="slide-stagger" style={{ ['--stagger' as string]: '0ms' }}>
          <h2 className="font-display text-[1.85rem] leading-[1.15] font-extrabold text-ink @2xl:text-[2.25rem] @4xl:text-[2.65rem]">
            {slide.headline}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/80 @4xl:text-xl">{slide.closingMessage}</p>

          {/* Primary CTA only */}
          <div className="mt-7">
            <ButtonLink
              to="/admission"
              size="lg"
              wrap
              className="slide-cta-emphasis px-7 py-3.5 text-base"
              icon={<ArrowRight aria-hidden className="order-last h-5 w-5" />}
            >
              {slide.primaryCta}
            </ButtonLink>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-brand-200/80 pt-4 text-xs text-brand-700 @4xl:text-sm">
            <span className="font-semibold">{t.school.address}</span>
            <span aria-hidden>·</span>
            <Link to={PAGE_PATH} className="font-semibold underline-offset-4 hover:text-brand-900 hover:underline">
              {slide.researchLinkLabel}
            </Link>
          </div>
        </div>

        {/* Enlarged QR Code anchor */}
        <div
          style={{ ['--stagger' as string]: '100ms' }}
          className="slide-stagger mx-auto w-full max-w-[340px] rounded-3xl bg-white p-6 text-center shadow-xl ring-1 shadow-brand-900/10 ring-brand-200"
        >
          <div className="flex items-center justify-center gap-2">
            <img src={LOGO_MARK_SVG} alt="" width={32} height={32} className="h-8 w-8" />
            <span className="eyebrow text-brand-700">{t.school.shortName}</span>
          </div>
          <img
            src="/admission-qr.png"
            alt={slide.qrAlt}
            width={240}
            height={240}
            loading="lazy"
            className="mx-auto mt-4 h-52 w-52 rounded-2xl ring-1 ring-brand-100 @4xl:h-60 @4xl:w-60"
          />
          <p className="mt-4 flex items-center justify-center gap-1.5 font-display text-lg font-bold text-ink">
            <QrCode aria-hidden className="h-4.5 w-4.5 text-brand-700" />
            {slide.qrTitle}
          </p>
          <p className="mt-1 text-xs leading-snug text-ink/75 @4xl:text-sm">{slide.qrText}</p>
        </div>
      </div>
    </div>
  )
}
