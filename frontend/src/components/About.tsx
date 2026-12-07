import { ArrowRight, Award, Eye, Quote, Target } from 'lucide-react'
import { Link } from 'react-router'
import { useLang } from '../lang-context'
import Card from './ui/Card'
import IconBadge from './ui/IconBadge'
import Section from './ui/Section'
import SectionHeading from './ui/SectionHeading'

/** `readMore` adds a link to the full About page (used on the home page). */
export default function About({ readMore = false }: { readMore?: boolean }) {
  const { t } = useLang()
  const a = t.about
  const p = a.principal

  return (
    <Section id="about" tone="white" labelledBy="about-title">
      <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
          <SectionHeading id="about-title" eyebrow={a.eyebrow} title={a.title} align="left" className="mb-8 md:mb-8" />
          <div className="space-y-5 text-lg text-ink/75">
            {a.story.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
          </div>
          <p className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-50 px-4 py-2.5 text-sm font-semibold text-brand-800">
            <Award aria-hidden className="h-4 w-4" />
            {a.registration}
          </p>
          {readMore && (
            <p className="mt-6">
              <Link
                to="/about"
                className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-900 hover:underline focus-visible:outline-3 focus-visible:outline-brand-500"
              >
                {t.pages.readMore}
                <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </p>
          )}
        </div>

        <div className="grid content-start gap-5">
          <Card className="p-7">
            <IconBadge icon={Target} />
            <h3 className="mt-5 font-display text-h3 font-bold text-ink">{a.missionTitle}</h3>
            <p className="mt-2 text-ink/70">{a.mission}</p>
          </Card>
          <Card className="p-7">
            <IconBadge icon={Eye} />
            <h3 className="mt-5 font-display text-h3 font-bold text-ink">{a.visionTitle}</h3>
            <p className="mt-2 text-ink/70">{a.vision}</p>
          </Card>
        </div>
      </div>

      {p.message && (
        <figure className="mt-16 grid gap-8 rounded-3xl bg-brand-50 p-8 ring-1 ring-brand-100 md:grid-cols-[auto_1fr] md:p-10">
          {p.photo ? (
            <img
              src={p.photo.src}
              width={p.photo.width}
              height={p.photo.height}
              alt={p.photo.alt}
              loading="lazy"
              decoding="async"
              className="aspect-square w-32 rounded-2xl object-cover md:w-40"
            />
          ) : (
            <IconBadge icon={Quote} size="lg" className="bg-white" />
          )}
          <div>
            <h3 className="font-display text-h3 font-bold text-ink">{p.heading}</h3>
            <blockquote className="mt-4 text-lg text-ink/80">
              <p>{p.message}</p>
            </blockquote>
            {p.name && (
              <figcaption className="mt-6 border-t border-brand-200 pt-4">
                <span className="block font-display font-bold text-ink">{p.name}</span>
                {p.title && <span className="text-sm text-ink/70">{p.title}</span>}
              </figcaption>
            )}
          </div>
        </figure>
      )}
    </Section>
  )
}
