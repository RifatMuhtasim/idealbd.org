import { ArrowRight, Phone } from 'lucide-react'
import { SCHOOL } from '../data/content'
import { useLang } from '../lang-context'
import { ButtonLink } from './ui/Button'
import Container from './ui/Container'

/** Closing call to action on inner pages: apply online, or get in touch. */
export default function PageCta({ contactLink = true }: { contactLink?: boolean }) {
  const { t } = useLang()
  const c = t.pages.cta
  return (
    <section aria-labelledby="page-cta-title" className="bg-white py-16 md:py-20">
      <Container>
        {/* A card on white, so it doesn't run into the dark footer below. */}
        <div className="relative flex flex-col items-start gap-8 overflow-hidden rounded-3xl bg-brand-800 px-7 py-10 text-white md:flex-row md:items-center md:justify-between md:px-12 md:py-14">
          <div aria-hidden className="absolute -right-16 -bottom-24 h-64 w-64 rounded-full bg-white/10" />
          <div aria-hidden className="absolute -top-20 right-40 h-40 w-40 rounded-full bg-white/5" />
          <div className="relative max-w-xl">
            <h2 id="page-cta-title" className="font-display text-h2 font-extrabold">
              {c.title}
            </h2>
            <p className="mt-3 text-lg text-brand-100">{c.text}</p>
          </div>
          <div className="relative flex flex-wrap gap-3">
            <ButtonLink to="/admission" variant="light" icon={<ArrowRight aria-hidden className="order-last h-5 w-5" />}>
              {t.common.applyOnline}
            </ButtonLink>
            {contactLink ? (
              <ButtonLink to="/contact" variant="secondary">
                {c.contact}
              </ButtonLink>
            ) : (
              <ButtonLink to={SCHOOL.phoneHref} variant="secondary" icon={<Phone aria-hidden className="h-5 w-5" />}>
                {t.common.callOffice}
              </ButtonLink>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
