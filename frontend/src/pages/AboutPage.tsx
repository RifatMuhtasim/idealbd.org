import { Award, CalendarDays, GraduationCap, Hourglass, type LucideIcon } from 'lucide-react'
import { CLASS_IDS } from '../../shared/classes'
import About from '../components/About'
import Facilities from '../components/Facilities'
import PageCta from '../components/PageCta'
import WhyUs from '../components/WhyUs'
import Container from '../components/ui/Container'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import { SCHOOL } from '../data/content'
import { formatNumber } from '../format'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLang } from '../lang-context'

const years = new Date().getFullYear() - SCHOOL.established

export default function AboutPage() {
  const { t, lang } = useLang()
  const p = t.pages.about
  const f = t.pages.facts
  useDocumentTitle(t.meta.aboutTitle, t.meta.aboutDescription)

  // Only facts we know for certain; school-supplied figures (students, teachers) stay on the home page until filled.
  const facts: { icon: LucideIcon; value: string; label: string }[] = [
    { icon: CalendarDays, value: formatNumber(SCHOOL.established, lang), label: f.founded },
    { icon: Hourglass, value: formatNumber(`${years}+`, lang), label: f.years },
    { icon: GraduationCap, value: formatNumber(CLASS_IDS.length, lang), label: f.classes },
    { icon: Award, value: formatNumber(SCHOOL.registrationNo, lang), label: f.registration },
  ]

  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} crumbs={[{ label: p.eyebrow }]} />

      <section aria-label={f.label} className="relative bg-white">
        <Container>
          <dl className="relative -mt-8 grid grid-cols-2 overflow-hidden rounded-3xl bg-white shadow-[0_20px_50px_-24px_rgb(34_35_43/0.35)] ring-1 ring-brand-100 md:-mt-10 md:grid-cols-4">
            {facts.map((x, i) => (
              <div
                key={x.label}
                className={[
                  'flex flex-col-reverse items-center gap-1 px-4 py-6 text-center md:py-8',
                  i % 2 === 1 ? 'border-l border-brand-100' : '',
                  i >= 2 ? 'border-t border-brand-100 md:border-t-0' : '',
                  i === 2 ? 'md:border-l' : '',
                ].join(' ')}
              >
                <dt className="text-sm text-ink/70">{x.label}</dt>
                <dd className="font-display text-3xl font-extrabold text-brand-800 md:text-4xl">{x.value}</dd>
                <x.icon aria-hidden className="mb-1 h-5 w-5 text-brand-500" />
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <About />
      <Reveal>
        <WhyUs />
      </Reveal>
      <Reveal>
        <Facilities />
      </Reveal>
      <PageCta />
    </>
  )
}
