import { MapPin, MessageCircle, Phone } from 'lucide-react'
import Contact from '../components/Contact'
import FAQ from '../components/FAQ'
import PageCta from '../components/PageCta'
import { ButtonLink } from '../components/ui/Button'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import { SCHOOL } from '../data/content'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLang } from '../lang-context'

export default function ContactPage() {
  const { t } = useLang()
  const p = t.pages.contact
  const c = t.contact
  useDocumentTitle(t.meta.contactTitle, t.meta.contactDescription)

  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} crumbs={[{ label: p.eyebrow }]}>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to={SCHOOL.phoneHref} icon={<Phone aria-hidden className="h-5 w-5" />}>
            {c.callNow}
          </ButtonLink>
          <ButtonLink to={SCHOOL.whatsappUrl} external wrap variant="secondary" icon={<MessageCircle aria-hidden className="h-5 w-5" />}>
            {c.whatsappUs}
          </ButtonLink>
          <ButtonLink to={SCHOOL.mapsUrl} external wrap variant="secondary" icon={<MapPin aria-hidden className="h-5 w-5" />}>
            {c.openMap}
          </ButtonLink>
        </div>
      </PageHero>
      <Contact showHeading={false} />
      <Reveal>
        <FAQ />
      </Reveal>
      <PageCta contactLink={false} />
    </>
  )
}
