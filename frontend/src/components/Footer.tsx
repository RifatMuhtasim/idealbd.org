import { Link } from 'react-router'
import { formatNumber } from '../format'
import { useLang } from '../lang-context'

const year = new Date().getFullYear()

export default function Footer() {
  const { t, lang } = useLang()

  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-10 text-center sm:px-6">
        <p className="font-display text-2xl font-bold text-white">{t.school.name}</p>
        <p>{t.school.tagline}</p>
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
