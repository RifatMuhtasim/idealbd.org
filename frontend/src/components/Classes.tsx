import { ArrowRight, Check, GraduationCap } from 'lucide-react'
import { Link } from 'react-router'
import { getClassConfig } from '../admission/config/classes'
import { useLang } from '../lang-context'
import Card from './ui/Card'
import IconBadge from './ui/IconBadge'
import Section from './ui/Section'
import SectionHeading from './ui/SectionHeading'

type Props = {
  /** The /classes page has its own h1, so it hides the section heading. */
  showHeading?: boolean
}

/** The seven classes, grouped by stage. Each card opens that class's page at /classes/:id. */
export default function Classes({ showHeading = true }: Props) {
  const { t } = useLang()
  const p = t.classes
  const coaching = p.coaching

  return (
    <Section id="classes" tone="tint" labelledBy={showHeading ? 'classes-title' : undefined}>
      {showHeading && <SectionHeading id="classes-title" eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} />}

      <div className="space-y-16">
        {p.groups.map((g) => (
          <div key={g.id}>
            <div className="flex flex-col gap-2 border-b border-brand-200 pb-5 md:flex-row md:items-end md:justify-between md:gap-8">
              <div>
                <h3 className="font-display text-2xl font-bold text-ink">{g.title}</h3>
                <p className="mt-1 text-sm font-semibold text-brand-700">{g.range}</p>
              </div>
              <p className="max-w-xl text-ink/70 md:text-right">{g.text}</p>
            </div>

            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {g.classes.map((id) => {
                const c = p.classes[id]
                const cfg = getClassConfig(id)
                const label = t.admissionFlow.classes[id].label
                return (
                  <Card
                    as="li"
                    key={id}
                    className="group relative flex flex-col transition-shadow focus-within:ring-2 focus-within:ring-brand-500 hover:shadow-md hover:ring-brand-300"
                  >
                    <div className="flex items-center gap-4">
                      <IconBadge icon={cfg.icon} className={`${cfg.tint} text-brand-800`} />
                      <div>
                        <h4 className="font-display text-xl font-bold text-ink">
                          {/* The overlay makes the whole card open the class page. */}
                          <Link
                            to={`/classes/${id}`}
                            className="outline-none after:absolute after:inset-0 after:rounded-2xl group-hover:text-brand-800"
                          >
                            {label}
                          </Link>
                        </h4>
                        <p className="text-sm text-ink/70">{c.age}</p>
                      </div>
                    </div>
                    <p className="mt-4 font-medium text-ink/85">{c.description}</p>
                    <ul className="mt-3 mb-5 space-y-2 text-[0.95rem] text-ink/70">
                      {c.bullets.map((b) => (
                        <li key={b} className="flex gap-2.5">
                          <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-brand-700" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 border-t border-brand-100 pt-3">
                      <span aria-hidden className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand-700 group-hover:underline">
                        {p.viewDetails}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                      <Link
                        to={`/admission?class=${id}`}
                        className="relative z-10 inline-flex min-h-11 items-center text-sm font-semibold text-ink/70 hover:text-brand-900 hover:underline focus-visible:outline-3 focus-visible:outline-brand-500"
                      >
                        {p.apply}
                        <span className="sr-only">: {label}</span>
                      </Link>
                    </div>
                  </Card>
                )
              })}
            </ul>
          </div>
        ))}

        {coaching.title && (
          <Card className="flex flex-col gap-6 p-8 md:flex-row md:items-start">
            <IconBadge icon={GraduationCap} size="lg" />
            <div>
              <h3 className="font-display text-2xl font-bold text-ink">{coaching.title}</h3>
              {coaching.text && <p className="mt-2 text-ink/70">{coaching.text}</p>}
              {coaching.bullets.length > 0 && (
                <ul className="mt-4 grid gap-2 text-ink/70 sm:grid-cols-2">
                  {coaching.bullets.map((b) => (
                    <li key={b} className="flex gap-2.5">
                      <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-brand-700" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Card>
        )}
      </div>
    </Section>
  )
}
