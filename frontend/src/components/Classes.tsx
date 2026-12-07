import { ArrowRight, Check, GraduationCap } from 'lucide-react'
import { Link } from 'react-router'
import { getClassConfig } from '../admission/config/classes'
import { useLang } from '../lang-context'
import Card from './ui/Card'
import IconBadge from './ui/IconBadge'
import Section from './ui/Section'
import SectionHeading from './ui/SectionHeading'

export default function Programs() {
  const { t } = useLang()
  const p = t.programs
  const coaching = p.coaching

  return (
    <Section id="programs" tone="tint" labelledBy="programs-title">
      <SectionHeading id="programs-title" eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} />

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
                return (
                  <Card as="li" key={id} className="flex flex-col">
                    <div className="flex items-center gap-4">
                      <IconBadge icon={cfg.icon} className={`${cfg.tint} text-brand-800`} />
                      <div>
                        <h4 className="font-display text-xl font-bold text-ink">{t.admissionFlow.classes[id].label}</h4>
                        <p className="text-sm text-ink/70">{c.age}</p>
                      </div>
                    </div>
                    <p className="mt-4 font-medium text-ink/85">{c.description}</p>
                    <ul className="mt-3 space-y-2 text-[0.95rem] text-ink/70">
                      {c.bullets.map((b) => (
                        <li key={b} className="flex gap-2.5">
                          <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-brand-700" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={`/admission?class=${id}`}
                      className="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-5 font-semibold text-brand-700 hover:text-brand-900 hover:underline focus-visible:outline-3 focus-visible:outline-brand-500"
                    >
                      {p.apply}
                      <span className="sr-only">: {t.admissionFlow.classes[id].label}</span>
                      <ArrowRight aria-hidden className="h-4 w-4" />
                    </Link>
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
