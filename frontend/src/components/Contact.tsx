import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from 'lucide-react'
import { useState, type ComponentType, type SVGProps } from 'react'
import MapIllustration from '../assets/illustrations/MapIllustration'
import { MAP_EMBED_URL, SCHOOL } from '../data/content'
import { useLang } from '../lang-context'
import { FacebookIcon } from './ui/BrandIcons'
import { Button, ButtonLink } from './ui/Button'
import { cx } from './ui/cx'
import Section from './ui/Section'
import SectionHeading from './ui/SectionHeading'

type Row = {
  icon: LucideIcon | ComponentType<SVGProps<SVGSVGElement>>
  label: string
  value: string
  href?: string
  external?: boolean
}

/** No form: parents reach the school directly by phone, WhatsApp or Facebook. */
export default function Contact({ showHeading = true }: { showHeading?: boolean }) {
  const { t } = useLang()
  const c = t.contact
  const [showMap, setShowMap] = useState(false)

  const rows: Row[] = [
    { icon: MapPin, label: c.addressLabel, value: t.school.address, href: SCHOOL.mapsUrl, external: true },
    { icon: Phone, label: c.phoneLabel, value: t.school.phone, href: SCHOOL.phoneHref },
    { icon: MessageCircle, label: c.whatsappLabel, value: t.school.phone, href: SCHOOL.whatsappUrl, external: true },
    { icon: FacebookIcon, label: c.facebookLabel, value: c.facebookValue, href: SCHOOL.facebookUrl, external: true },
    ...(c.hours ? [{ icon: Clock, label: c.hoursLabel, value: c.hours }] : []),
    ...(SCHOOL.email ? [{ icon: Mail, label: c.emailLabel, value: SCHOOL.email, href: `mailto:${SCHOOL.email}` }] : []),
  ]

  return (
    <Section id="contact" tone="white" labelledBy={showHeading ? 'contact-title' : undefined}>
      {/* The /contact page has its own h1, so it hides this heading. */}
      {showHeading && <SectionHeading id="contact-title" eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />}

      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <ul className="grid gap-3">
            {rows.map((r) => {
              const body = (
                <>
                  <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                    <r.icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-ink/70">{r.label}</span>
                    <span className="block font-semibold break-words text-ink">{r.value}</span>
                  </span>
                  {r.external && (
                    <>
                      <ExternalLink aria-hidden className="ml-auto h-4 w-4 shrink-0 text-brand-500" />
                      <span className="sr-only">{t.common.opensInNewTab}</span>
                    </>
                  )}
                </>
              )
              const box = 'flex items-center gap-4 rounded-2xl bg-surface p-4 ring-1 ring-brand-100'
              return (
                <li key={r.label}>
                  {r.href ? (
                    <a
                      href={r.href}
                      {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className={cx(
                        box,
                        'transition hover:ring-brand-300 focus-visible:outline-3 focus-visible:outline-brand-500',
                      )}
                    >
                      {body}
                    </a>
                  ) : (
                    <div className={box}>{body}</div>
                  )}
                </li>
              )
            })}
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink to={SCHOOL.phoneHref} icon={<Phone aria-hidden className="h-5 w-5" />}>
              {c.callNow}
            </ButtonLink>
            <ButtonLink to={SCHOOL.whatsappUrl} external wrap variant="secondary" icon={<MessageCircle aria-hidden className="h-5 w-5" />}>
              {c.whatsappUs}
            </ButtonLink>
            <ButtonLink to={SCHOOL.facebookUrl} external wrap variant="secondary" icon={<FacebookIcon className="h-5 w-5" />}>
              {c.facebookUs}
            </ButtonLink>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-brand-100">
          {showMap ? (
            <iframe
              src={MAP_EMBED_URL}
              title={c.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-96 w-full border-0 sm:aspect-[4/3] sm:h-auto"
            />
          ) : (
            <div className="relative h-96 sm:aspect-[4/3] sm:h-auto">
              <MapIllustration className="absolute inset-0 h-full w-full" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-3 bg-gradient-to-t from-white via-white/95 to-white/0 p-6 pt-16">
                <p className="font-semibold text-ink">{t.school.address}</p>
                <div className="flex flex-wrap gap-3">
                  <Button onClick={() => setShowMap(true)} icon={<MapPin aria-hidden className="h-5 w-5" />}>
                    {c.showMap}
                  </Button>
                  <ButtonLink to={SCHOOL.mapsUrl} external wrap variant="secondary" icon={<ExternalLink aria-hidden className="h-4 w-4" />}>
                    {c.openMap}
                  </ButtonLink>
                </div>
                <p className="text-sm text-ink/70">{c.mapNote}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </Section>
  )
}
