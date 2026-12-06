import { useState } from 'react'
import { Link } from 'react-router'
import { LOGO_HEIGHT, LOGO_URL, LOGO_WIDTH } from '../brand'
import { useLang } from '../lang-context'
import LangToggle from './LangToggle'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { t } = useLang()

  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-cream/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6">
        <Link to="/#home" className="flex shrink-0 items-center gap-2">
          <img src={LOGO_URL} width={LOGO_WIDTH} height={LOGO_HEIGHT} alt="" className="h-8 w-auto min-[380px]:h-9 sm:h-11" />
          <span className="font-display text-base font-bold leading-none min-[380px]:text-lg sm:text-xl">
            {t.school.shortName}
            <span className="block text-xs font-semibold text-ink/60">{t.school.shortSub}</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-5 lg:flex">
          {t.nav.links.map((link) => (
            <li key={link.href}>
              <Link to={link.href} className="font-semibold whitespace-nowrap text-ink/80 transition hover:text-brand-dark">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <LangToggle />
          <Link
            to="/admission"
            className="hidden rounded-full bg-coral px-5 py-2 font-bold whitespace-nowrap text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md lg:inline-block"
          >
            {t.nav.apply}
          </Link>
          <button
            type="button"
            className="rounded-lg p-2 lg:hidden"
            aria-label={t.nav.toggleMenu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {open ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <ul className="space-y-1 border-t border-ink/5 px-4 pt-2 pb-4 lg:hidden">
          {t.nav.links.map((link) => (
            <li key={link.href}>
              <Link
                to={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2 font-semibold hover:bg-sun/30"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/admission"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-full bg-coral px-3 py-2 text-center font-bold text-white"
            >
              {t.nav.apply}
            </Link>
          </li>
        </ul>
      )}
    </header>
  )
}
