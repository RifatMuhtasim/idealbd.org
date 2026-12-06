import { Link } from 'react-router'
import { LOGO_HEIGHT, LOGO_URL, LOGO_WIDTH } from '../brand'
import { SCHOOL } from '../data/content'
import { formatNumber } from '../format'
import { useLang } from '../lang-context'

const year = new Date().getFullYear()

export default function Footer() {
  const { t, lang } = useLang()

  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-10 text-center sm:px-6">
        <div className="rounded-3xl bg-white px-5 py-3 shadow-lg">
          <img src={LOGO_URL} width={LOGO_WIDTH} height={LOGO_HEIGHT} alt="" loading="lazy" className="h-24 w-auto" />
        </div>
        <div>
          <p className="font-display text-2xl font-bold text-white">{t.school.name}</p>
          <p className="text-sm font-semibold tracking-wide text-white/60">{t.school.established}</p>
        </div>
        <p>{t.school.tagline}</p>
        <address className="flex flex-col items-center gap-1 not-italic sm:flex-row sm:gap-3">
          <a href={SCHOOL.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-sun">
            📍 {t.school.address}
          </a>
          <span aria-hidden className="hidden sm:inline">·</span>
          <a href={SCHOOL.phoneHref} className="hover:text-sun">
            📞 {t.school.phone}
          </a>
          <span aria-hidden className="hidden sm:inline">·</span>
          <a href={SCHOOL.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-sun">
            💬 {t.footer.facebook}
          </a>
        </address>
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {t.nav.links.map((l) => (
            <li key={l.href}>
              <Link to={l.href} className="hover:text-sun">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-sm">
          © {formatNumber(year, lang)} {t.school.name}{lang === 'bn' ? '।' : '.'} {t.footer.rights}
        </p>
      </div>
    </footer>
  )
}
