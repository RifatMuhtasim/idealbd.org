import { useLang } from '../lang-context'
import Section from './ui/Section'
import SectionHeading from './ui/SectionHeading'

/** Timeline of the school day. Hidden until content.routine.items is filled in. */
export default function DailyRoutine() {
  const { t } = useLang()
  const r = t.routine
  if (r.items.length === 0) return null

  return (
    <Section id="routine" tone="tint" labelledBy="routine-title">
      <SectionHeading id="routine-title" eyebrow={r.eyebrow} title={r.title} subtitle={r.subtitle} />
      <ol className="mx-auto max-w-3xl">
        {r.items.map((item, i) => (
          <li key={item.time + item.title} className="relative grid grid-cols-[6.5rem_1fr] gap-6 pb-10 last:pb-0 sm:grid-cols-[8rem_1fr]">
            <p className="pt-0.5 text-right font-display font-bold text-brand-700">{item.time}</p>
            <div className="relative border-l-2 border-brand-200 pl-6">
              <span aria-hidden className="absolute top-1.5 -left-[7px] h-3 w-3 rounded-full bg-brand-700 ring-4 ring-surface" />
              {i === r.items.length - 1 && <span aria-hidden className="absolute top-5 -left-0.5 bottom-0 w-1 bg-surface" />}
              <h3 className="font-display text-lg font-bold text-ink">{item.title}</h3>
              {item.text && <p className="mt-1 text-ink/70">{item.text}</p>}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
