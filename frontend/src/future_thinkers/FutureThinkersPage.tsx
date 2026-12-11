import { ArrowRight, Check, ChevronDown, Presentation, ShieldAlert, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { fill } from '../admission/lib/text'
import { LOGO_MARK_SVG } from '../brand'
import PageCta from '../components/PageCta'
import { ButtonLink } from '../components/ui/Button'
import { cx } from '../components/ui/cx'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import SectionHeading from '../components/ui/SectionHeading'
import { formatNumber } from '../format'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLang } from '../lang-context'
import { EinzoDiagram } from './components/illustrations'
import { DeckIconBadge } from './components/SlideFrame'
import { TINTS } from './components/tints'
import { getDeckOutline, PRESENTATION_PATH } from './outline'
import { researchData, type PolicyId } from './researchData'
import { deckSlides } from './slides'

/**
 * /future-thinkers: The detailed Future Thinkers programme & research resource.
 * Preserves all five pilot policy designs, 2027–2028 evaluation methodology,
 * child-protection & AI governance rules, and full bibliography, while linking to
 * the 9-slide parent-facing presentation (/future-thinkers/presentation).
 */
export default function FutureThinkersPage() {
  const { t, lang } = useLang()
  const r = researchData[lang]
  const cover = deckSlides[lang][0]
  const outline = getDeckOutline(lang)
  const [activePolicy, setActivePolicy] = useState<PolicyId>('policy8')

  useDocumentTitle(t.meta.futureThinkersTitle, t.meta.futureThinkersDescription)

  const selectedPolicy = r.policiesSection.policies.find((p) => p.id === activePolicy) ?? r.policiesSection.policies[0]
  const selectedTint = TINTS[selectedPolicy.tint]
  const L = r.policiesSection.labels

  const jumpLinks = [
    { href: '#ft-partnership', label: r.partnership.eyebrow },
    { href: '#ft-policies', label: r.policiesSection.title },
    { href: '#ft-evaluation', label: r.evaluation.eyebrow },
    { href: '#ft-governance', label: r.governance.eyebrow },
    { href: '#ft-references', label: r.references.eyebrow },
    { href: '#ft-outline', label: r.outlineSection.eyebrow },
  ]

  return (
    <>
      <PageHero
        eyebrow={r.hero.eyebrow}
        title={r.hero.title}
        crumbs={[{ label: r.hero.crumb }]}
        side={
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-brand-200/80">
            <EinzoDiagram venn={cover.venn} />
          </div>
        }
      >
        <p className="mt-4 inline-flex items-center rounded-xl bg-accent-50 px-3.5 py-1.5 font-display text-base font-bold text-accent-800 ring-1 ring-accent/40 md:text-lg">
          {r.hero.tagline}
        </p>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink/80 md:text-lg">{r.hero.subtitle}</p>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-xl bg-white py-1.5 pr-3.5 pl-2 font-display text-sm font-bold text-ink ring-1 ring-brand-200">
            <img src={LOGO_MARK_SVG} alt="" width={28} height={28} className="h-7 w-7" />
            {t.school.name}
          </span>
          <span aria-hidden className="text-lg text-brand-600">
            ×
          </span>
          <span className="rounded-xl bg-white px-3.5 py-2 font-display text-sm font-bold text-ink ring-1 ring-brand-200">
            Tablab Research
          </span>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <ButtonLink to={PRESENTATION_PATH} size="lg" wrap icon={<Presentation aria-hidden className="h-5 w-5" />}>
            {r.hero.viewPresentation}
          </ButtonLink>
          <ButtonLink
            to="/admission"
            variant="secondary"
            size="lg"
            wrap
            icon={<ArrowRight aria-hidden className="order-last h-5 w-5" />}
          >
            {r.hero.applyOnline}
          </ButtonLink>
        </div>
        <p className="mt-2.5 text-sm text-ink/70">{r.hero.presentationNote}</p>

        <nav aria-label={r.hero.jumpNavTitle} className="mt-6 flex flex-wrap gap-2">
          {jumpLinks.map((j) => (
            <a
              key={j.href}
              href={j.href}
              className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-brand-800 ring-1 ring-brand-200 transition-colors hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-500"
            >
              {j.label}
            </a>
          ))}
        </nav>
      </PageHero>

      {/* Partnership, Roles & Team */}
      <Section id="ft-partnership-section" labelledBy="ft-partnership">
        <SectionHeading
          id="ft-partnership"
          eyebrow={r.partnership.eyebrow}
          title={r.partnership.title}
          subtitle={r.partnership.subtitle}
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl bg-surface p-6 ring-1 ring-brand-200/80">
            <div className="flex items-center gap-3">
              <img src={LOGO_MARK_SVG} alt="" width={36} height={36} className="h-9 w-9" />
              <h3 className="font-display text-h3 font-bold text-ink">{r.partnership.iksRoleTitle}</h3>
            </div>
            <ul className="mt-4 space-y-2.5">
              {r.partnership.iksRoles.map((role) => (
                <li key={role} className="flex gap-2.5 text-ink/85">
                  <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-leaf-700" />
                  <span>{role}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-surface p-6 ring-1 ring-brand-200/80">
            <div className="flex items-center gap-3">
              <DeckIconBadge icon="flask" size="sm" className="bg-white" />
              <h3 className="font-display text-h3 font-bold text-ink">{r.partnership.tablabRoleTitle}</h3>
            </div>
            <ul className="mt-4 space-y-2.5">
              {r.partnership.tablabRoles.map((role) => (
                <li key={role} className="flex gap-2.5 text-ink/85">
                  <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-brand-700" />
                  <span>{role}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-h3 font-bold text-ink">{r.partnership.teamTitle}</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {r.partnership.team.map((m) => (
                <li key={m.name} className="rounded-2xl bg-white p-4 ring-1 ring-brand-200/80">
                  <p className="text-xs font-bold text-brand-700">{m.role}</p>
                  <p className="mt-1 font-display text-base font-bold text-ink">{m.name}</p>
                  <p className="text-sm text-ink/75">{m.position}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-h3 font-bold text-ink">{r.partnership.principlesTitle}</h3>
            <ul className="mt-4 space-y-2.5">
              {r.partnership.principles.map((p) => (
                <li key={p.title} className="flex gap-3 rounded-xl bg-white p-3.5 ring-1 ring-brand-100">
                  <span aria-hidden className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf-50 ring-1 ring-leaf/40">
                    <Check className="h-3.5 w-3.5 text-leaf-700" />
                  </span>
                  <p className="text-sm leading-relaxed text-ink/85">
                    <span className="font-bold text-ink">{p.title}:</span> {p.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Five Pilot Policies (Interactive Tabs + Full Experiment Details) */}
      <Section tone="tint" id="ft-policies-section" labelledBy="ft-policies">
        <SectionHeading
          id="ft-policies"
          eyebrow={r.policiesSection.eyebrow}
          title={r.policiesSection.title}
          subtitle={r.policiesSection.subtitle}
        />

        <p className="mb-4 text-center text-sm font-medium text-brand-700">{r.policiesSection.selectPrompt}</p>

        {/* Policy Selector Tabs */}
        <div
          role="tablist"
          aria-label={r.policiesSection.title}
          className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5"
        >
          {r.policiesSection.policies.map((p) => {
            const active = p.id === selectedPolicy.id
            const tint = TINTS[p.tint]
            return (
              <button
                key={p.id}
                role="tab"
                type="button"
                aria-selected={active}
                aria-controls={`panel-${p.id}`}
                id={`tab-${p.id}`}
                onClick={() => setActivePolicy(p.id)}
                className={cx(
                  'relative flex flex-col items-start gap-1.5 overflow-hidden rounded-2xl p-4 text-left transition-all',
                  'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
                  active
                    ? 'bg-white shadow-md ring-2 ring-brand-700'
                    : 'bg-white/80 ring-1 ring-brand-200 hover:bg-white hover:ring-brand-400',
                )}
              >
                <span aria-hidden className={cx('absolute inset-x-0 top-0 h-1', tint.bar)} />
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="text-xs font-bold text-brand-700">{p.number}</span>
                  <DeckIconBadge icon={p.icon} size="xs" className={tint.soft} />
                </div>
                <span className="font-display text-sm font-bold text-ink">{p.title}</span>
                <span className="text-xs text-ink/70">{p.classesAndSubjects}</span>
              </button>
            )
          })}
        </div>

        {/* Active Policy Detailed Experiment Panel */}
        <article
          role="tabpanel"
          id={`panel-${selectedPolicy.id}`}
          aria-labelledby={`tab-${selectedPolicy.id}`}
          className="relative mt-6 overflow-hidden rounded-3xl bg-white p-6 shadow-sm ring-1 ring-brand-200 md:p-8"
        >
          <span aria-hidden className={cx('absolute inset-x-0 top-0 h-1.5', selectedTint.bar)} />

          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-brand-100 pb-6">
            <div className="flex items-start gap-4">
              <DeckIconBadge icon={selectedPolicy.icon} size="lg" className={selectedTint.soft} />
              <div>
                <p className="text-sm font-bold text-brand-700">
                  {selectedPolicy.number} · {selectedPolicy.tag}
                </p>
                <h3 className="mt-1 font-display text-h3 font-extrabold text-ink md:text-2xl">{selectedPolicy.title}</h3>
                <p className="mt-1 text-sm font-semibold text-brand-800">{selectedPolicy.classesAndSubjects}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {/* Left summary blocks */}
            <div className="space-y-4">
              <div className="rounded-2xl bg-surface p-4 ring-1 ring-brand-100">
                <h4 className="text-xs font-bold tracking-wide text-brand-700 uppercase">{L.proposal}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/85">{selectedPolicy.proposalSummary}</p>
              </div>

              <div className="rounded-2xl bg-surface p-4 ring-1 ring-brand-100">
                <h4 className="text-xs font-bold tracking-wide text-brand-700 uppercase">{L.anchors}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/80">{selectedPolicy.policyAnchors}</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-surface p-4 ring-1 ring-brand-100">
                  <h4 className="text-xs font-bold tracking-wide text-brand-700 uppercase">{L.delivery}</h4>
                  <p className="mt-1.5 text-sm leading-snug text-ink/85">{selectedPolicy.deliveryMethod}</p>
                </div>
                <div className="rounded-2xl bg-surface p-4 ring-1 ring-brand-100">
                  <h4 className="text-xs font-bold tracking-wide text-brand-700 uppercase">{L.duration}</h4>
                  <p className="mt-1.5 text-sm leading-snug text-ink/85">{selectedPolicy.durationAndFrequency}</p>
                </div>
              </div>
            </div>

            {/* Right: AI responsibilities & Experiment arms */}
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-leaf-50/70 p-4 ring-1 ring-leaf/30">
                  <h4 className="text-xs font-bold tracking-wide text-leaf-700 uppercase">{L.aiDoes}</h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-ink/85">
                    {selectedPolicy.aiDoes.map((item) => (
                      <li key={item} className="flex gap-2">
                        <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-leaf-700" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl bg-brand-50 p-4 ring-1 ring-brand-200">
                  <h4 className="text-xs font-bold tracking-wide text-brand-800 uppercase">{L.aiNever}</h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-ink/85">
                    {selectedPolicy.aiNever.map((item) => (
                      <li key={item} className="flex gap-2">
                        <X aria-hidden className="mt-1 h-4 w-4 shrink-0 text-danger" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl bg-surface p-4 ring-1 ring-brand-100">
                <h4 className="text-xs font-bold tracking-wide text-brand-700 uppercase">{L.arms}</h4>
                <ul className="mt-2.5 space-y-2">
                  {selectedPolicy.experimentArms.map((a) => (
                    <li key={a.arm} className="rounded-xl bg-white p-3 ring-1 ring-brand-100">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-ink">
                          {a.arm}: {a.name}
                        </span>
                        <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                          {a.assignment}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-ink/80">{a.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Outcomes, Measures, Analysis, Risks, Stop Rules & Workload */}
          <div className="mt-6 grid gap-4 border-t border-brand-100 pt-6 md:grid-cols-2">
            <details open className="group rounded-2xl bg-surface p-4 ring-1 ring-brand-200/80">
              <summary className="flex cursor-pointer list-none items-center justify-between font-display text-sm font-bold text-ink">
                <span>
                  {L.primaryOutcome} & {L.measures}
                </span>
                <ChevronDown aria-hidden className="h-4 w-4 text-brand-700 transition-transform group-open:rotate-180" />
              </summary>
              <div className="mt-3 space-y-3 text-sm text-ink/85">
                <p>
                  <span className="font-bold text-ink">{L.primaryOutcome}:</span> {selectedPolicy.primaryOutcome}
                </p>
                <div>
                  <p className="font-bold text-ink">{L.secondaryOutcomes}:</p>
                  <ul className="mt-1 flex flex-wrap gap-1.5">
                    {selectedPolicy.secondaryOutcomes.map((s) => (
                      <li key={s} className="rounded-full bg-white px-2.5 py-0.5 text-xs font-medium ring-1 ring-brand-200">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-bold text-ink">{L.measures}:</p>
                  <ul className="mt-1 list-disc space-y-1 pl-5">
                    {selectedPolicy.measures.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
                <p>
                  <span className="font-bold text-ink">{L.analysis}:</span> {selectedPolicy.analysisApproach}
                </p>
                <div>
                  <p className="font-bold text-ink">{L.researchQuestions}:</p>
                  <ul className="mt-1 list-disc space-y-1 pl-5">
                    {selectedPolicy.researchQuestions.map((rq) => (
                      <li key={rq}>{rq}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </details>

            <details open className="group rounded-2xl bg-surface p-4 ring-1 ring-brand-200/80">
              <summary className="flex cursor-pointer list-none items-center justify-between font-display text-sm font-bold text-ink">
                <span>
                  {L.risks}, {L.stopRules} & {L.workload}
                </span>
                <ChevronDown aria-hidden className="h-4 w-4 text-brand-700 transition-transform group-open:rotate-180" />
              </summary>
              <div className="mt-3 space-y-3 text-sm text-ink/85">
                <div>
                  <p className="font-bold text-ink">{L.risks}:</p>
                  <ul className="mt-1.5 space-y-2">
                    {selectedPolicy.risksAndMitigations.map((rm) => (
                      <li key={rm.risk} className="rounded-xl bg-white p-2.5 ring-1 ring-brand-100">
                        <p className="font-semibold text-ink">{rm.risk}</p>
                        <p className="mt-0.5 text-xs text-ink/80">{rm.mitigation}</p>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="rounded-xl border-l-4 border-danger/70 bg-white p-3">
                  <span className="font-bold text-ink">{L.stopRules}:</span> {selectedPolicy.stopRules}
                </p>
                <p>
                  <span className="font-bold text-ink">{L.workload}:</span> {selectedPolicy.teacherWorkload}
                </p>
                <p>
                  <span className="font-bold text-ink">{L.requirements}:</span> {selectedPolicy.implementationRequirements}
                </p>
              </div>
            </details>
          </div>
        </article>
      </Section>

      {/* Evaluation Timeline & Comparison Design */}
      <Section id="ft-evaluation-section" labelledBy="ft-evaluation">
        <SectionHeading
          id="ft-evaluation"
          eyebrow={r.evaluation.eyebrow}
          title={r.evaluation.title}
          subtitle={r.evaluation.subtitle}
        />

        <div className="grid gap-5 md:grid-cols-3">
          {r.evaluation.designHighlights.map((h) => (
            <div key={h.title} className="rounded-2xl bg-surface p-6 ring-1 ring-brand-200/80">
              <h3 className="font-display text-lg font-bold text-ink">{h.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">{h.text}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-12 font-display text-h3 font-bold text-ink">{r.evaluation.wavesTitle}</h3>
        <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {r.evaluation.waves.map((w) => (
            <li key={w.wave} className="flex flex-col rounded-2xl bg-white p-5 ring-1 ring-brand-200">
              <p className="font-display text-lg font-bold text-ink">{w.wave}</p>
              <p className="mt-1 text-sm font-bold text-brand-800">{w.timing}</p>
              <p className="mt-1.5 rounded-lg bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">{w.perPolicyNote}</p>
              <p className="mt-2.5 text-sm leading-snug text-ink/80">{w.scope}</p>
            </li>
          ))}
        </ol>

        <div className="mt-6 space-y-3">
          <p className="rounded-2xl border-l-4 border-leaf bg-leaf-50 px-5 py-4 text-sm font-semibold text-leaf-700">
            {r.evaluation.waitlistNote}
          </p>
          <p className="rounded-2xl bg-brand-50 px-5 py-3 text-sm text-brand-800 ring-1 ring-brand-200">
            {r.evaluation.participantsRoll ?? r.evaluation.participantsPendingNote}
          </p>
        </div>
      </Section>

      {/* Child Protection, Consent, Screen-Time & Limitations */}
      <Section tone="tint" id="ft-governance-section" labelledBy="ft-governance">
        <SectionHeading
          id="ft-governance"
          eyebrow={r.governance.eyebrow}
          title={r.governance.title}
          subtitle={r.governance.subtitle}
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {r.governance.safeguards.map((s) => (
            <div key={s.title} className="rounded-2xl bg-white p-6 ring-1 ring-brand-200/80">
              <div className="flex items-center gap-3">
                <DeckIconBadge icon={s.icon} size="sm" className="bg-leaf-50 text-leaf-700 ring-leaf/30" />
                <h3 className="font-display text-lg font-bold text-ink">{s.title}</h3>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-ink/85">
                {s.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-leaf-700" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-3xl bg-white p-6 ring-1 ring-brand-200 md:p-8">
          <h3 className="font-display text-h3 font-bold text-ink">{r.governance.screenBudgetTitle}</h3>
          <p className="mt-2 max-w-3xl text-sm text-ink/80">{r.governance.screenBudgetSubtitle}</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-brand-200 text-xs font-bold text-brand-700 uppercase">
                  <th className="py-2.5 pr-4">{lang === 'bn' ? 'পরীক্ষা / দল' : 'Experiment & Arm'}</th>
                  <th className="py-2.5 pr-4">{lang === 'bn' ? 'ব্যবহৃত মাধ্যম' : 'Screen Use'}</th>
                  <th className="py-2.5">{lang === 'bn' ? 'সাপ্তাহিক সীমা' : 'Weekly Budget'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-100">
                {r.governance.screenBudgetRows.map((row) => (
                  <tr key={row.experiment}>
                    <td className="py-3 pr-4 font-semibold text-ink">{row.experiment}</td>
                    <td className="py-3 pr-4 text-ink/80">{row.deviceType}</td>
                    <td className="py-3 font-bold text-brand-800">{row.weeklyBudget}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-10">
          <h3 className="flex items-center gap-2 font-display text-h3 font-bold text-ink">
            <ShieldAlert aria-hidden className="h-5 w-5 text-accent-800" />
            {r.governance.limitationsTitle}
          </h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {r.governance.limitations.map((lim) => (
              <div key={lim.title} className="rounded-2xl bg-white p-5 ring-1 ring-brand-200/80">
                <h4 className="font-display text-base font-bold text-ink">{lim.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/80">{lim.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Organised Research & Policy References */}
      <Section id="ft-references-section" labelledBy="ft-references">
        <SectionHeading
          id="ft-references"
          eyebrow={r.references.eyebrow}
          title={r.references.title}
          subtitle={r.references.subtitle}
        />

        <div className="mx-auto max-w-4xl space-y-3">
          {r.references.groups.map((grp, i) => (
            <details
              key={grp.id}
              open={i === 0}
              className="group rounded-2xl bg-surface p-5 ring-1 ring-brand-200/80"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-ink">
                <span>{grp.title}</span>
                <ChevronDown aria-hidden className="h-5 w-5 shrink-0 text-brand-700 transition-transform group-open:rotate-180" />
              </summary>
              <ul className="mt-3 list-disc space-y-2 border-t border-brand-200/70 pt-3 pl-5 text-sm leading-relaxed text-ink/85">
                {grp.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </Section>

      {/* Dynamic 9-Slide Presentation Outline */}
      <Section tone="tint" id="ft-outline-section" labelledBy="ft-outline">
        <SectionHeading
          id="ft-outline"
          eyebrow={r.outlineSection.eyebrow}
          title={r.outlineSection.title}
          subtitle={r.outlineSection.subtitle}
        />

        <div className="mb-8 flex justify-center">
          <ButtonLink to={PRESENTATION_PATH} size="lg" wrap icon={<Presentation aria-hidden className="h-5 w-5" />}>
            {r.hero.viewPresentation}
          </ButtonLink>
        </div>

        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {outline.map((item) => (
            <li key={item.kind}>
              <Link
                to={item.href}
                className={cx(
                  'flex h-full items-center gap-3.5 rounded-2xl bg-white p-4 ring-1 ring-brand-200 transition-colors',
                  'hover:bg-brand-50 hover:ring-brand-400 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
                )}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-700 text-sm font-bold text-white tabular-nums">
                  {formatNumber(item.number, lang)}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-brand-700">
                    {fill(r.outlineSection.slideLabel, { n: formatNumber(item.number, lang) })} · {item.eyebrow}
                  </p>
                  <p className="font-display text-sm font-bold text-ink">{item.menuTitle}</p>
                </div>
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
