import { ArrowRight, CalendarDays, CircleCheck, GraduationCap, Phone } from 'lucide-react'
import { LOGO_HEIGHT, LOGO_URL, LOGO_WIDTH } from '../brand'
import { SCHOOL } from '../data/content'
import { formatNumber } from '../format'
import { useLang } from '../lang-context'
import Badge from './ui/Badge'
import { ButtonLink } from './ui/Button'
import Container from './ui/Container'
import { fill } from '../admission/lib/text'

export default function Hero() {
  const { t, lang } = useLang()
  const h = t.hero
  const n = t.notice
  const stats = t.stats.items.filter((s) => s.value)
  const photo = t.heroImage

  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden bg-brand-50">
      <div aria-hidden className="bg-dots absolute inset-0 [mask-image:linear-gradient(to_bottom,black_30%,transparent)]" />

      <Container className="relative grid items-center gap-12 pt-12 pb-14 md:pt-20 md:pb-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <Badge>
            <span aria-hidden className="h-2 w-2 rounded-full bg-accent" />
            {n.session ? fill(n.badge, { session: n.session }) : n.badgeNoSession}
          </Badge>

          <h1 id="hero-title" tabIndex={-1} className="mt-6 font-display text-h1 font-extrabold text-ink outline-none">
            {h.titleBefore}
            <span className="relative inline-block">
              {h.titleHighlight}
              <span aria-hidden className="absolute inset-x-0 -bottom-1 h-1.5 rounded-full bg-brand-500" />
            </span>
            {h.titleAfter}
          </h1>

          <p className="mt-6 text-xl font-medium text-ink/85">{h.lead}</p>
          <p className="mt-4 max-w-xl text-ink/70">{h.text}</p>
          {n.deadline && <p className="mt-4 font-semibold text-accent-800">{fill(n.deadlineText, { deadline: n.deadline })}</p>}

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/admission" size="lg" icon={<ArrowRight aria-hidden className="order-last h-5 w-5" />}>
              {t.common.applyOnline}
            </ButtonLink>
            <ButtonLink to={SCHOOL.phoneHref} variant="secondary" size="lg" icon={<Phone aria-hidden className="h-5 w-5" />}>
              {t.common.callOffice}
            </ButtonLink>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/70">
            {h.trust.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CircleCheck aria-hidden className="h-4 w-4 text-brand-700" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="overflow-hidden rounded-[2rem] bg-white p-2.5 shadow-xl ring-1 ring-brand-100">
            {photo ? (
              <img
                src={photo.src}
                width={photo.width}
                height={photo.height}
                alt={photo.alt}
                fetchPriority="high"
                className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
              />
            ) : (
              <div className="flex aspect-[4/3] w-full items-center justify-center rounded-[1.5rem] bg-brand-50 p-10 sm:p-14">
                <img
                  src={LOGO_URL}
                  width={LOGO_WIDTH}
                  height={LOGO_HEIGHT}
                  alt={t.school.name}
                  fetchPriority="high"
                  className="h-full w-full object-contain"
                />
              </div>
            )}
          </div>

          <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg ring-1 ring-brand-100 sm:-bottom-5 sm:-left-5">
            <span aria-hidden className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
              <CalendarDays className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-xs text-ink/70">{h.cardSinceLabel}</span>
              <span className="font-display text-xl font-extrabold text-ink">{formatNumber(SCHOOL.established, lang)}</span>
            </span>
          </div>

          <div className="absolute top-4 right-4 hidden items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lg ring-1 ring-brand-100 sm:flex sm:-top-5 sm:-right-5">
            <span aria-hidden className="grid h-10 w-10 place-items-center rounded-xl bg-accent-50 text-accent-800">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-xs text-ink/70">{h.cardClassesLabel}</span>
              <span className="font-display text-base font-bold text-ink">{h.cardClassesValue}</span>
            </span>
          </div>
        </div>
      </Container>

      {stats.length >= 2 && (
        <Container className="relative pb-14 md:pb-20">
          <dl
            aria-label={t.stats.label}
            className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-brand-100 shadow-sm ring-1 ring-brand-100 md:grid-flow-col md:auto-cols-fr md:grid-cols-none"
          >
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col bg-white px-5 py-6 text-center">
                <dt className="order-2 mt-1 text-sm text-ink/70">{s.label}</dt>
                <dd className="font-display text-3xl font-extrabold text-brand-700">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      )}
    </section>
  )
}
