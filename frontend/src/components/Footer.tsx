import { ArrowUp, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Link } from 'react-router'
import { CLASS_IDS } from '../../shared/classes'
import { LOGO_MARK_1X, LOGO_MARK_2X } from '../brand'
import { SCHOOL } from '../data/content'
import { PAGE_PATH } from '../future_thinkers/outline'
import { formatNumber } from '../format'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useLang } from '../lang-context'
import { FacebookIcon } from './ui/BrandIcons'
import Container from './ui/Container'

const year = new Date().getFullYear()

export default function Footer() {
  const { t, lang } = useLang()
  const reduced = useReducedMotion()
  const links = t.nav.links.filter((l) => l.id !== 'facilities' || t.facilities.items.length > 0)

  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
    // Keyboard and screen-reader users land at the start of the page too.
    document.querySelector<HTMLElement>('header a')?.focus({ preventScroll: true })
  }

  const link = 'rounded hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
  const heading = 'font-display text-sm font-bold tracking-wide text-white uppercase'

  return (
    <footer className="bg-brand-950 text-brand-200">
      <Container className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white">
              <img src={LOGO_MARK_1X} srcSet={`${LOGO_MARK_1X} 1x, ${LOGO_MARK_2X} 2x`} width={48} height={48} alt="" loading="lazy" />
            </span>
            <div>
              <p className="font-display text-lg leading-snug font-bold text-white">{t.school.name}</p>
              <p className="text-sm">{t.school.established}</p>
            </div>
          </div>
          <p className="mt-5 max-w-xs">{t.school.tagline}</p>
          <p className="mt-2 text-sm">{t.school.registration}</p>
        </div>

        <nav aria-labelledby="footer-links">
          <h2 id="footer-links" className={heading}>
            {t.footer.quickLinks}
          </h2>
          <ul className="mt-4 space-y-2.5">
            {links.map((l) => (
              <li key={l.id}>
                <Link to={l.href} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/admission" className={link}>
                {t.common.applyOnline}
              </Link>
            </li>
            <li>
              <Link to={PAGE_PATH} className={link}>
                {t.footer.futureThinkers}
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-labelledby="footer-classes">
          <h2 id="footer-classes" className={heading}>
            {t.footer.classes}
          </h2>
          <ul className="mt-4 space-y-2.5">
            {CLASS_IDS.map((id) => (
              <li key={id}>
                <Link to={`/classes/${id}`} className={link}>
                  {t.admissionFlow.classes[id].label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>{t.footer.contact}</h2>
          <address className="mt-4 space-y-3 not-italic">
            <a href={SCHOOL.mapsUrl} target="_blank" rel="noopener noreferrer" className={`flex gap-3 ${link}`}>
              <MapPin aria-hidden className="mt-1 h-4 w-4 shrink-0 text-brand-300" />
              {t.school.address}
            </a>
            <a href={SCHOOL.phoneHref} className={`flex gap-3 ${link}`}>
              <Phone aria-hidden className="mt-1 h-4 w-4 shrink-0 text-brand-300" />
              {t.school.phone}
            </a>
            <a href={SCHOOL.whatsappUrl} target="_blank" rel="noopener noreferrer" className={`flex gap-3 ${link}`}>
              <MessageCircle aria-hidden className="mt-1 h-4 w-4 shrink-0 text-brand-300" />
              {t.common.whatsapp}
            </a>
            <a href={SCHOOL.facebookUrl} target="_blank" rel="noopener noreferrer" className={`flex gap-3 ${link}`}>
              <FacebookIcon className="mt-1 h-4 w-4 shrink-0 text-brand-300" />
              {t.common.facebook}
            </a>
            {t.contact.hours && (
              <p className="flex gap-3">
                <Clock aria-hidden className="mt-1 h-4 w-4 shrink-0 text-brand-300" />
                {t.contact.hours}
              </p>
            )}
            {SCHOOL.email && (
              <a href={`mailto:${SCHOOL.email}`} className={`flex gap-3 ${link}`}>
                <Mail aria-hidden className="mt-1 h-4 w-4 shrink-0 text-brand-300" />
                {SCHOOL.email}
              </a>
            )}
          </address>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-sm sm:flex-row">
          <p>
            © {formatNumber(year, lang)} {t.school.name}
            {lang === 'bn' ? '।' : '.'} {t.footer.rights}
          </p>
          <button
            type="button"
            onClick={backToTop}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
          >
            <ArrowUp aria-hidden className="h-4 w-4" />
            {t.common.backToTop}
          </button>
        </Container>
      </div>
    </footer>
  )
}
