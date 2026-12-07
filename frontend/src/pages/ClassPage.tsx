import {
  ArrowLeft,
  ArrowRight,
  BookOpenText,
  Calculator,
  CalendarCheck,
  ClipboardCheck,
  Earth,
  FileText,
  FlaskConical,
  HeartHandshake,
  Languages,
  LayoutGrid,
  Layers,
  Lightbulb,
  ListChecks,
  Music,
  Palette,
  Phone,
  Shapes,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { CLASS_IDS, type ClassId } from '../../shared/classes'
import { getClassConfig } from '../admission/config/classes'
import { fill } from '../admission/lib/text'
import PageCta from '../components/PageCta'
import { ButtonLink } from '../components/ui/Button'
import Container from '../components/ui/Container'
import { cx } from '../components/ui/cx'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import { SCHOOL, type SubjectIcon } from '../data/content'
import { formatNumber } from '../format'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLang } from '../lang-context'
import { useJsonLd } from '../seo/head'
import { classMeta } from '../seo/routes'
import NotFound from './NotFound'

const SUBJECT_ICONS: Record<SubjectIcon, LucideIcon> = {
  bangla: BookOpenText,
  english: Languages,
  math: Calculator,
  science: FlaskConical,
  world: Earth,
  values: HeartHandshake,
  art: Palette,
  play: Shapes,
  rhymes: Music,
  general: Lightbulb,
}

function isClassId(id: string | undefined): id is ClassId {
  return (CLASS_IDS as readonly string[]).includes(id ?? '')
}

/** /classes/:classId, one page per class. Unknown ids show the 404 page. */
export default function ClassPage() {
  const { classId } = useParams()
  if (!isClassId(classId)) return <NotFound />
  // Keyed so moving to the next/previous class starts fresh (scroll reveals, etc.).
  return <ClassDetails key={classId} id={classId} />
}

function ClassDetails({ id }: { id: ClassId }) {
  const { t, lang } = useLang()
  const cp = t.classPage
  const info = t.classes.classes[id]
  const label = t.admissionFlow.classes[id].label
  const group = t.classes.groups.find((g) => g.classes.includes(id)) ?? t.classes.groups[0]
  const cfg = getClassConfig(id)
  const meta = classMeta(t, id)
  useDocumentTitle(meta.title, meta.description)

  // Course structured data for search engines.
  useJsonLd('class-jsonld', {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: `${label} – ${t.school.name}`,
    description: info.overview,
    inLanguage: lang,
    educationalLevel: group.title,
    url: `${SCHOOL.url}/classes/${id}`,
    teaches: info.subjects.map((s) => s.name),
    provider: { '@type': 'School', '@id': `${SCHOOL.url}/#school`, name: t.school.name, url: SCHOOL.url },
  })

  const index = CLASS_IDS.indexOf(id)
  const prev = index > 0 ? CLASS_IDS[index - 1] : null
  const next = index < CLASS_IDS.length - 1 ? CLASS_IDS[index + 1] : null
  const n = t.notice
  const documents = t.admission.documents
  const applyTo = `/admission?class=${id}`

  const glance: { icon: LucideIcon; label: string; value: string }[] = [
    { icon: CalendarCheck, label: cp.ageLabel, value: info.age },
    { icon: Layers, label: cp.stage, value: `${group.title} · ${group.range}` },
    { icon: ListChecks, label: cp.subjectsLabel, value: fill(cp.subjectsCount, { n: formatNumber(info.subjects.length, lang) }) },
    { icon: ClipboardCheck, label: cp.assessmentLabel, value: group.assessmentShort },
  ]

  return (
    <>
      <PageHero
        eyebrow={`${cp.stage}: ${group.title}`}
        title={label}
        subtitle={info.description}
        crumbs={[{ label: t.classes.eyebrow, to: '/classes' }, { label }]}
        media={
          <span aria-hidden className={cx('grid h-14 w-14 shrink-0 place-items-center rounded-2xl ring-1 ring-black/5', cfg.tint)}>
            <cfg.icon className="h-7 w-7 text-brand-800" strokeWidth={1.75} />
          </span>
        }
        side={
          <aside aria-labelledby="glance-title" className="rounded-3xl bg-white p-6 shadow-[0_20px_50px_-24px_rgb(34_35_43/0.35)] ring-1 ring-brand-100 md:p-7">
            <h2 id="glance-title" className="font-display text-lg font-bold text-ink">
              {cp.glanceTitle}
            </h2>
            <dl className="mt-4 divide-y divide-brand-100">
              {glance.map((g) => (
                <div key={g.label} className="flex items-start gap-3 py-3.5">
                  <g.icon aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                  <div className="min-w-0">
                    <dt className="text-sm text-ink/65">{g.label}</dt>
                    <dd className="font-semibold text-ink">{g.value}</dd>
                  </div>
                </div>
              ))}
              <div className="flex items-start gap-3 py-3.5">
                <Sparkles aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-accent-800" />
                <div>
                  <dt className="text-sm text-ink/65">{cp.admissionLabel}</dt>
                  <dd className="flex items-start gap-2 font-semibold text-ink">
                    <span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-leaf-700" />
                    {n.session ? fill(n.badge, { session: n.session }) : n.badgeNoSession}
                  </dd>
                </div>
              </div>
            </dl>
          </aside>
        }
      >
        <p className="mt-5 max-w-2xl text-ink/75">{info.overview}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to={applyTo} size="lg" icon={<ArrowRight aria-hidden className="order-last h-5 w-5" />}>
            {t.classes.apply}
          </ButtonLink>
          <ButtonLink to={SCHOOL.phoneHref} size="lg" variant="secondary" icon={<Phone aria-hidden className="h-5 w-5" />}>
            {t.common.callOffice}
          </ButtonLink>
        </div>
      </PageHero>

      {/* What children learn: the year's main goals. */}
      <section aria-labelledby="learn-title" className="bg-white py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading id="learn-title" eyebrow={label} title={cp.learnTitle} subtitle={cp.learnSubtitle} align="left" className="mb-10 md:mb-12" />
            <ol className="grid gap-5 md:grid-cols-3">
              {info.bullets.map((b, i) => (
                <li key={b} className="relative rounded-2xl bg-brand-50 p-6 ring-1 ring-brand-100">
                  <span aria-hidden className="font-display text-4xl font-extrabold text-brand-300">
                    {formatNumber(String(i + 1).padStart(2, '0'), lang)}
                  </span>
                  <p className="mt-3 text-lg font-semibold text-ink">{b}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      {info.subjects.length > 0 && (
        <section aria-labelledby="subjects-title" className="bg-surface py-16 md:py-24">
          <Container>
            <Reveal>
              <SectionHeading id="subjects-title" eyebrow={label} title={cp.subjectsTitle} subtitle={cp.subjectsSubtitle} align="left" className="mb-10 md:mb-12" />
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {info.subjects.map((s) => {
                  const Icon = SUBJECT_ICONS[s.icon]
                  return (
                    <li key={s.name} className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-brand-100">
                      <span aria-hidden className={cx('grid h-12 w-12 shrink-0 place-items-center rounded-xl', cfg.tint)}>
                        <Icon className="h-6 w-6 text-brand-800" strokeWidth={1.75} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-bold text-ink">{s.name}</h3>
                        <p className="mt-1 text-[0.95rem] text-ink/70">{s.text}</p>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </Reveal>
          </Container>
        </section>
      )}

      {/* How we teach, how progress is checked, and how to join. */}
      <section aria-labelledby="approach-title" className="bg-white py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
          <Reveal>
            <SectionHeading id="approach-title" eyebrow={group.title} title={cp.approachTitle} align="left" className="mb-8 md:mb-10" />
            {group.approach.length > 0 && (
              <ol className="space-y-4">
                {group.approach.map((a, i) => (
                  <li key={a} className="flex gap-4">
                    <span
                      aria-hidden
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-700 font-display text-sm font-bold text-white"
                    >
                      {formatNumber(i + 1, lang)}
                    </span>
                    <p className="pt-1.5 text-lg text-ink/80">{a}</p>
                  </li>
                ))}
              </ol>
            )}

            {group.assessment && (
              <div className="mt-10 flex gap-4 rounded-2xl border-l-4 border-brand-500 bg-brand-50 p-6">
                <ClipboardCheck aria-hidden className="mt-0.5 h-6 w-6 shrink-0 text-brand-700" />
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">{cp.assessmentTitle}</h3>
                  <p className="mt-1 text-ink/75">{group.assessment}</p>
                </div>
              </div>
            )}
          </Reveal>

          <Reveal className="lg:pt-4">
            <div className="rounded-3xl bg-brand-950 p-7 text-white md:p-8">
              <span aria-hidden className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-brand-200">
                <FileText className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <h2 className="mt-5 font-display text-h3 font-bold">{fill(cp.admissionTitle, { class: label })}</h2>
              <p className="mt-3 text-brand-200">{fill(cp.admissionText, { class: label, age: lang === 'en' ? info.age.toLowerCase() : info.age })}</p>
              {documents.length > 0 && (
                <>
                  <h3 className="mt-6 font-semibold">{t.admission.documentsTitle}</h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-brand-200">
                    {documents.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </>
              )}
              <div className="mt-7 grid gap-3">
                <ButtonLink to={applyTo} variant="light" block wrap icon={<ArrowRight aria-hidden className="order-last h-5 w-5" />}>
                  {t.classes.apply}
                </ButtonLink>
                <a
                  href={SCHOOL.phoneHref}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
                >
                  <Phone aria-hidden className="h-4 w-4" />
                  {t.school.phone}
                </a>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <nav aria-label={t.classes.eyebrow} className="border-t border-brand-100 bg-surface py-12 md:py-14">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2">
            {prev ? <SiblingCard id={prev} dir="prev" /> : <span className="hidden sm:block" />}
            {next && <SiblingCard id={next} dir="next" />}
          </div>
          <p className="mt-6 text-center">
            <Link
              to="/classes"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 font-semibold text-ink/75 hover:text-brand-900 hover:underline focus-visible:outline-3 focus-visible:outline-brand-500"
            >
              <LayoutGrid aria-hidden className="h-4 w-4" />
              {cp.allClasses}
            </Link>
          </p>
        </Container>
      </nav>

      <PageCta />
    </>
  )
}

/** A link card to the previous or next class. */
function SiblingCard({ id, dir }: { id: ClassId; dir: 'prev' | 'next' }) {
  const { t } = useLang()
  const cfg = getClassConfig(id)
  const isNext = dir === 'next'
  const arrow: ReactNode = isNext ? (
    <ArrowRight aria-hidden className="h-5 w-5 transition-transform group-hover:translate-x-1" />
  ) : (
    <ArrowLeft aria-hidden className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
  )

  return (
    <Link
      to={`/classes/${id}`}
      className={cx(
        'group flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-brand-100 transition hover:shadow-md hover:ring-brand-300',
        'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
        isNext && 'flex-row-reverse text-right',
      )}
    >
      <span className="text-brand-700">{arrow}</span>
      <span aria-hidden className={cx('grid h-12 w-12 shrink-0 place-items-center rounded-xl', cfg.tint)}>
        <cfg.icon className="h-6 w-6 text-brand-800" strokeWidth={1.75} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm text-ink/65">{isNext ? t.classPage.next : t.classPage.prev}</span>
        <span className="block font-display text-lg font-bold text-ink group-hover:text-brand-800">{t.admissionFlow.classes[id].label}</span>
        <span className="block text-sm text-ink/65">{t.classes.classes[id].age}</span>
      </span>
    </Link>
  )
}
