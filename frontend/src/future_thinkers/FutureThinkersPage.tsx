import { ArrowRight, Check, ChevronRight, Presentation, X } from 'lucide-react'
import { Link } from 'react-router'
import { LOGO_MARK_SVG } from '../brand'
import PageCta from '../components/PageCta'
import { ButtonLink } from '../components/ui/Button'
import { cx } from '../components/ui/cx'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import { fill } from '../admission/lib/text'
import { formatNumber } from '../format'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLang } from '../lang-context'
import { EinzoDiagram } from './components/layouts'
import { TINTS } from './components/tints'
import { DeckIconBadge } from './components/SlideFrame'
import { PRESENTATION_PATH, SLIDE_NAMES, SLIDE_ORDER, slideHref, slideNumber, type SlideKey } from './outline'
import { deck, deckUi } from './slides'

const POLICIES = ['policy8', 'policy1', 'policy2', 'policy19', 'policy5'] as const satisfies readonly SlideKey[]

/** "View slide 6": opens the presentation on the slide that covers this part of the page. */
function SlideLink({ slide, className }: { slide: SlideKey; className?: string }) {
  const { lang } = useLang()
  const ui = deckUi[lang]
  const n = slideNumber(slide)
  return (
    <Link
      to={slideHref(n)}
      className={cx(
        'inline-flex min-h-11 items-center gap-2 rounded-xl px-1 font-semibold text-brand-800 underline-offset-4 hover:underline',
        'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
        className,
      )}
    >
      <Presentation aria-hidden className="h-4.5 w-4.5" />
      {fill(ui.page.viewSlide, { n: formatNumber(n, lang) })}
    </Link>
  )
}

/**
 * /future-thinkers: the Future Thinkers project as an ordinary page of the site (navbar and footer),
 * built from the same text as the presentation (slides.ts). "View the presentation" opens the
 * full-screen deck at /future-thinkers/presentation, and every section links to its own slide.
 */
export default function FutureThinkersPage() {
  const { t, lang } = useLang()
  const d = deck[lang]
  const ui = deckUi[lang]
  const p = ui.page
  useDocumentTitle(t.meta.futureThinkersTitle, t.meta.futureThinkersDescription)

  const presentationButton = (
    <ButtonLink to={PRESENTATION_PATH} size="lg" wrap icon={<Presentation aria-hidden className="h-5 w-5" />}>
      {p.viewPresentation}
    </ButtonLink>
  )

  return (
    <>
      <PageHero
        eyebrow={d.cover.eyebrow}
        title={d.cover.title}
        crumbs={[{ label: p.crumb }]}
        side={
          <div className="rounded-3xl bg-white p-6 ring-1 ring-brand-100">
            <EinzoDiagram venn={d.cover.venn} />
          </div>
        }
      >
        <p className="mt-4 font-display text-xl font-bold text-brand-800 md:text-2xl">{d.cover.tagline}</p>
        <p className="mt-1 max-w-2xl text-lg text-ink/75 md:text-xl">{d.cover.taglineSub}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="rounded-xl bg-white px-3.5 py-2 font-display font-bold text-ink ring-1 ring-brand-200">{d.cover.partnerA}</span>
          <span aria-hidden className="text-xl text-brand-600">
            ×
          </span>
          <span className="inline-flex items-center gap-2 rounded-xl bg-white py-1 pr-3.5 pl-1.5 font-display font-bold text-ink ring-1 ring-brand-200">
            <img src={LOGO_MARK_SVG} alt="" width={32} height={32} className="h-8 w-8" />
            {d.cover.partnerB}
          </span>
        </div>
        <p className="mt-3 text-sm text-ink/70">{d.cover.note}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {presentationButton}
          <ButtonLink to="/admission" variant="secondary" size="lg" wrap icon={<ArrowRight aria-hidden className="order-last h-5 w-5" />}>
            {t.common.applyOnline}
          </ButtonLink>
        </div>
        <p className="mt-3 text-sm text-ink/70">{p.presentationNote}</p>
      </PageHero>

      {/* The problem */}
      <Section labelledBy="ft-problem">
        <SectionHeading id="ft-problem" eyebrow={d.problem.eyebrow} title={d.problem.title} subtitle={d.problem.intro} />
        <ul className="grid gap-5 md:grid-cols-2">
          {d.problem.points.map((x) => (
            <li key={x.title} className="flex gap-4 rounded-2xl bg-surface p-6 ring-1 ring-brand-100">
              <DeckIconBadge icon={x.icon} className="bg-white" />
              <div>
                <h3 className="font-display text-h3 font-bold text-ink">{x.title}</h3>
                <p className="mt-1.5 text-ink/75">{x.text}</p>
                <p className="mt-2 text-sm text-brand-700">
                  <span className="font-semibold">{ui.sourceLabel}:</span> {x.source}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 rounded-2xl border-l-4 border-accent bg-accent-50 px-6 py-4 font-semibold text-accent-800">{d.problem.closing}</p>
        <SlideLink slide="problem" className="mt-4" />
      </Section>

      {/* Our approach and how the system works */}
      <Section tone="tint" labelledBy="ft-approach">
        <SectionHeading id="ft-approach" eyebrow={d.solution.eyebrow} title={d.solution.headline} subtitle={d.solution.sub} />
        <ul className="flex flex-wrap justify-center gap-3">
          {d.solution.chips.map((c) => (
            <li key={c} className="inline-flex items-center gap-2 rounded-full bg-leaf-50 px-4 py-2 font-semibold text-leaf-700 ring-1 ring-leaf/30">
              <Check aria-hidden className="h-4 w-4" />
              {c}
            </li>
          ))}
        </ul>

        <h3 className="mt-16 font-display text-h3 font-bold text-ink">{d.system.title}</h3>
        <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {d.system.flow.map((f, i) => (
            <li key={f.title} className="relative rounded-2xl bg-white p-5 ring-1 ring-brand-200">
              <div className="flex items-center gap-2.5">
                <DeckIconBadge icon={f.icon} size="sm" />
                <span className="font-display font-bold text-ink">
                  {formatNumber(i + 1, lang)}. {f.title}
                </span>
              </div>
              <p className="mt-2 text-sm text-ink/75">{f.text}</p>
              {i < d.system.flow.length - 1 && (
                <ChevronRight aria-hidden className="absolute top-1/2 -right-3.5 z-10 hidden h-5 w-5 -translate-y-1/2 text-brand-400 lg:block" />
              )}
            </li>
          ))}
        </ol>

        <h3 className="mt-12 font-display text-h3 font-bold text-ink">{d.system.piecesTitle}</h3>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {d.system.pieces.map((x) => (
            <li key={x.title} className="rounded-2xl bg-white p-5 ring-1 ring-brand-100">
              <DeckIconBadge icon={x.icon} />
              <h4 className="mt-3 font-display text-lg font-bold text-ink">{x.title}</h4>
              <p className="mt-1 text-sm text-ink/75">{x.text}</p>
              {x.todo && (
                <span className="mt-2 inline-block rounded-full bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-700 ring-1 ring-brand-200">
                  {ui.todoBadge}
                </span>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-x-6">
          <SlideLink slide="solution" />
          <SlideLink slide="system" />
        </div>
      </Section>

      {/* A day in the life (an illustration) */}
      <Section labelledBy="ft-story">
        <SectionHeading id="ft-story" eyebrow={d.story.eyebrow} title={d.story.title} subtitle={d.story.intro} />
        <p className="mx-auto -mt-6 mb-10 w-fit rounded-full bg-sun/20 px-4 py-1.5 text-center text-sm font-semibold text-accent-800 ring-1 ring-sun/50">
          {d.story.label}
        </p>
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {d.story.steps.map((s, i) => {
            const isSlip = s.icon === 'paper'
            return (
              <li
                key={s.title}
                className={cx('rounded-2xl p-6', isSlip ? 'border-2 border-dashed border-brand-300 bg-white' : 'bg-surface ring-1 ring-brand-100')}
              >
                <div className="flex items-center gap-3">
                  <DeckIconBadge icon={s.icon} size="sm" className="bg-white" />
                  <span className="text-sm font-bold text-brand-700">{formatNumber(i + 1, lang)}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-ink">{s.title}</h3>
                <p className={cx('mt-1.5', isSlip ? 'font-display text-lg font-semibold text-brand-900' : 'text-ink/75')}>{s.text}</p>
              </li>
            )
          })}
        </ol>
        <p className="mt-6 rounded-2xl border-l-4 border-leaf bg-leaf-50 px-6 py-4 font-semibold text-leaf-700">{d.story.closing}</p>
        <SlideLink slide="story" className="mt-4" />
      </Section>

      {/* The five pilot policies */}
      <Section tone="tint" labelledBy="ft-policies">
        <SectionHeading id="ft-policies" eyebrow={p.policiesEyebrow} title={p.policiesTitle} subtitle={p.policiesSub} />
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {POLICIES.map((key) => {
            const s = d[key]
            const tint = TINTS[s.tint]
            return (
              <li key={key} className="relative flex flex-col overflow-hidden rounded-2xl bg-white p-6 ring-1 ring-brand-100">
                <span aria-hidden className={cx('absolute inset-x-0 top-0 h-1', tint.bar)} />
                <div className="flex items-center gap-3">
                  <DeckIconBadge icon={s.icon} className={tint.soft} />
                  <div>
                    <p className="text-sm font-semibold text-brand-700">{s.number}</p>
                    <h3 className="font-display text-h3 font-bold text-ink">{s.title}</h3>
                  </div>
                </div>
                <p className="mt-3 text-sm text-ink/70">
                  {s.classes} · {s.anchor}
                </p>
                <h4 className="mt-4 text-sm font-bold text-ink">{ui.policy.forChild}</h4>
                <ul className="mt-2 space-y-1.5">
                  {s.forChild.map((x) => (
                    <li key={x} className="flex gap-2 text-ink/85">
                      <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-leaf-700" />
                      {x}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 flex gap-2 text-sm text-ink/75">
                  <X aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
                  <span>
                    <span className="font-semibold">{ui.policy.aiNever}:</span> {s.aiNever[0]}
                  </span>
                </p>
                <SlideLink slide={key} className="mt-auto pt-3" />
              </li>
            )
          })}
        </ul>
      </Section>

      {/* Research and measurement */}
      <Section labelledBy="ft-evidence">
        <SectionHeading id="ft-evidence" eyebrow={d.evidence.eyebrow} title={d.evidence.title} />
        <h3 className="eyebrow text-brand-700">{d.evidence.researchTitle}</h3>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {d.evidence.studies.map((s) => (
            <li key={s.source} className="rounded-2xl bg-surface p-6 ring-1 ring-brand-100">
              <p className="text-ink/85">{s.finding}</p>
              <p className="mt-2 text-sm text-brand-700">
                <span className="font-semibold">{ui.sourceLabel}:</span> {s.source}
              </p>
            </li>
          ))}
        </ul>
        <h3 className="mt-12 eyebrow text-brand-700">{d.evidence.measureTitle}</h3>
        <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {d.evidence.waves.map((w, i) => (
            <li key={w.label} className="rounded-2xl bg-white p-5 ring-1 ring-brand-200">
              <p className="text-sm font-bold text-brand-700">{formatNumber(i + 1, lang)}</p>
              <p className="mt-1 font-display text-lg font-bold text-ink">{w.label}</p>
              <p className="font-semibold text-brand-800">{w.when}</p>
              <p className="mt-1 text-sm text-ink/75">{w.text}</p>
            </li>
          ))}
        </ol>
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {d.evidence.safeguards.map((s) => (
            <li key={s} className="inline-flex items-center gap-1.5 rounded-full bg-leaf-50 px-3.5 py-1.5 text-sm font-semibold text-leaf-700 ring-1 ring-leaf/30">
              <Check aria-hidden className="h-4 w-4" />
              {s}
            </li>
          ))}
        </ul>
        {/* TODO(research): hidden until the number of children taking part is known. */}
        {d.evidence.participants && <p className="mt-4 text-sm text-brand-700">{d.evidence.participants}</p>}
        <SlideLink slide="evidence" className="mt-4" />
      </Section>

      {/* For parents */}
      <Section tone="tint" labelledBy="ft-benefits">
        <SectionHeading id="ft-benefits" eyebrow={d.benefits.eyebrow} title={d.benefits.title} subtitle={d.benefits.intro} />
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {d.benefits.points.map((x) => (
            <li key={x.title} className="flex gap-4 rounded-2xl bg-white p-6 ring-1 ring-brand-100">
              <DeckIconBadge icon={x.icon} />
              <div>
                <h3 className="font-display text-lg font-bold text-ink">{x.title}</h3>
                <p className="mt-1 text-ink/75">{x.text}</p>
              </div>
            </li>
          ))}
          <li className="flex flex-col justify-center gap-2 rounded-2xl border border-dashed border-brand-300 p-6 text-sm text-brand-800 sm:col-span-2 xl:col-span-4 lg:flex-row lg:gap-8">
            <p>{d.benefits.goalNote}</p>
            <p>{d.benefits.fairNote}</p>
          </li>
        </ul>
        <SlideLink slide="benefits" className="mt-4" />
      </Section>

      {/* Team and principles */}
      <Section labelledBy="ft-team">
        <SectionHeading id="ft-team" eyebrow={d.team.eyebrow} title={d.team.title} />
        <div className="grid gap-10 lg:grid-cols-2">
          <ul className="space-y-4">
            {d.team.people.map((x) => (
              <li key={x.name} className="rounded-2xl bg-surface p-5 ring-1 ring-brand-100">
                <p className="text-sm font-semibold text-brand-700">{x.role}</p>
                <p className="font-display text-lg font-bold text-ink">{x.name}</p>
                <p className="text-sm text-ink/75">{x.position}</p>
              </li>
            ))}
          </ul>
          <div>
            <h3 className="font-display text-h3 font-bold text-ink">{d.team.principlesTitle}</h3>
            <ul className="mt-4 space-y-3">
              {d.team.principles.map((x) => (
                <li key={x.title} className="flex gap-3">
                  <span aria-hidden className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf-50 ring-1 ring-leaf/40">
                    <Check className="h-3.5 w-3.5 text-leaf-700" />
                  </span>
                  <p className="text-ink/85">
                    <span className="font-bold text-ink">{x.title}:</span> {x.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <SlideLink slide="team" className="mt-4" />
      </Section>

      {/* The presentation: open it, or go straight to one slide */}
      <Section tone="tint" labelledBy="ft-outline">
        <SectionHeading id="ft-outline" eyebrow={p.outlineEyebrow} title={p.outlineTitle} subtitle={p.outlineSub} />
        <div className="mb-8 flex justify-center">{presentationButton}</div>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SLIDE_ORDER.map((key, i) => (
            <li key={key}>
              <Link
                to={slideHref(i + 1)}
                className={cx(
                  'flex h-full min-h-14 items-center gap-3 rounded-xl bg-white px-4 py-3 ring-1 ring-brand-200 transition-colors',
                  'hover:bg-brand-50 hover:ring-brand-400 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
                )}
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-700 text-sm font-bold text-white">
                  {formatNumber(i + 1, lang)}
                </span>
                <span className="font-semibold text-ink">{SLIDE_NAMES[lang][key]}</span>
              </Link>
            </li>
          ))}
        </ol>
      </Section>

      <Reveal>
        <PageCta contactLink={false} />
      </Reveal>
    </>
  )
}
