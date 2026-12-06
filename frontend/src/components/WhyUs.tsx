import { useLang } from '../lang-context'
import { ICONS } from './icons'
import IconBadge from './ui/IconBadge'
import Section from './ui/Section'
import SectionHeading from './ui/SectionHeading'

export default function WhyUs() {
  const { t } = useLang()
  const w = t.whyUs

  return (
    <Section id="why-us" tone="dark" labelledBy="why-us-title">
      <SectionHeading id="why-us-title" dark eyebrow={w.eyebrow} title={w.title} subtitle={w.subtitle} />
      <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {w.items.map((f) => (
          <li key={f.title}>
            <IconBadge icon={ICONS[f.icon]} tone="dark" />
            <h3 className="mt-5 font-display text-h3 font-bold text-white">{f.title}</h3>
            <p className="mt-2 text-brand-200">{f.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
