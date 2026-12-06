import BooksIllustration from '../assets/illustrations/BooksIllustration'
import { useLang } from '../lang-context'
import { ICONS } from './icons'
import IconBadge from './ui/IconBadge'
import Section from './ui/Section'
import SectionHeading from './ui/SectionHeading'

/** Hidden until content.facilities.items is filled in. */
export default function Facilities() {
  const { t } = useLang()
  const f = t.facilities
  if (f.items.length === 0) return null

  return (
    <Section id="facilities" tone="white" labelledBy="facilities-title">
      <SectionHeading id="facilities-title" eyebrow={f.eyebrow} title={f.title} subtitle={f.subtitle} />
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {f.items.map((item) => (
          <li key={item.title} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-brand-100">
            <div className="aspect-[4/3] bg-brand-50">
              {item.photo ? (
                <img
                  src={item.photo.src}
                  width={item.photo.width}
                  height={item.photo.height}
                  alt={item.photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              ) : (
                <BooksIllustration className="h-full w-full" />
              )}
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3">
                <IconBadge icon={ICONS[item.icon]} size="sm" />
                <h3 className="font-display text-h3 font-bold text-ink">{item.title}</h3>
              </div>
              <p className="mt-3 text-ink/70">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
