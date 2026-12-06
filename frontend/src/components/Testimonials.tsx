import { Quote } from 'lucide-react'
import { useLang } from '../lang-context'
import Card from './ui/Card'
import Section from './ui/Section'
import SectionHeading from './ui/SectionHeading'

/** Parent quotes. Hidden until content.testimonials.items is filled in. */
export default function Testimonials() {
  const { t } = useLang()
  const s = t.testimonials
  if (s.items.length === 0) return null

  return (
    <Section id="testimonials" tone="tint" labelledBy="testimonials-title">
      <SectionHeading id="testimonials-title" eyebrow={s.eyebrow} title={s.title} />
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {s.items.map((q) => (
          <Card as="li" key={q.name + q.quote.slice(0, 12)} className="flex flex-col p-7">
            <Quote aria-hidden className="h-7 w-7 text-brand-400" />
            <blockquote className="mt-4 flex-1 text-ink/80">
              <p>{q.quote}</p>
            </blockquote>
            <p className="mt-6 border-t border-brand-100 pt-4">
              <span className="block font-semibold text-ink">{q.name}</span>
              {q.relation && <span className="text-sm text-ink/70">{q.relation}</span>}
            </p>
          </Card>
        ))}
      </ul>
    </Section>
  )
}
