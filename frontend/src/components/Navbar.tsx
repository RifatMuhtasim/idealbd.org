import { ArrowRight, Menu, Phone, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { LOGO_MARK_1X, LOGO_MARK_2X } from '../brand'
import { SCHOOL } from '../data/content'
import { useActiveSection } from '../hooks/useActiveSection'
import { useScrolled } from '../hooks/useScrolled'
import { useLang } from '../lang-context'
import LangToggle from './LangToggle'
import { ButtonLink } from './ui/Button'
import Container from './ui/Container'
import { cx } from './ui/cx'

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

export default function Navbar() {
  const { t } = useLang()
  const { pathname, key } = useLocation()
  // The menu remembers which page it was opened on, so any navigation (including #section links) closes it.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === key
  const setOpen = (next: boolean | ((v: boolean) => boolean)) =>
    setOpenOn((prev) => {
      const isOpen = prev === key
      return (typeof next === 'function' ? next(isOpen) : next) ? key : null
    })
  const scrolled = useScrolled(8)
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  // Sections with no content are hidden on the page, so their links are hidden too.
  const links = t.nav.links.filter((l) => l.id !== 'facilities' || t.facilities.items.length > 0)
  const isHome = pathname === '/'
  // On the home page, highlight the section in view; on other pages, the link for that page.
  const sectionInView = useActiveSection(
    links.filter((l) => l.href.startsWith('/#')).map((l) => l.id),
    isHome,
  )
  const pageLink = links.find((l) => l.href !== '/' && !l.href.includes('#') && pathname.startsWith(l.href))
  const active = isHome ? (sectionInView ?? 'home') : (pageLink?.id ?? null)

  // While open: lock page scroll, close on Esc, keep Tab inside the header.
  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    root.classList.add('menu-open')
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenOn(null)
        toggleRef.current?.focus()
        return
      }
      if (e.key !== 'Tab' || !headerRef.current) return
      const items = Array.from(headerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null,
      )
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    // Move focus into the panel.
    headerRef.current?.querySelector<HTMLElement>('#mobile-menu a')?.focus()
    return () => {
      root.classList.remove('menu-open')
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const linkClass = (id: string) =>
    cx(
      'rounded-lg px-3 py-2 font-medium whitespace-nowrap transition-colors',
      'focus-visible:outline-3 focus-visible:outline-brand-500',
      active === id ? 'bg-brand-50 text-brand-800' : 'text-ink/75 hover:bg-brand-50 hover:text-brand-800',
    )

  return (
    <header
      ref={headerRef}
      className={cx(
        'sticky top-0 z-50 transition-[background-color,box-shadow] duration-200',
        scrolled || open ? 'bg-white shadow-[0_1px_0_rgb(214_215_222),0_6px_20px_-12px_rgb(34_35_43/0.25)]' : 'bg-white/85 backdrop-blur',
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-3 md:h-[4.5rem]">
        {/* No aria-label: the link's name is its visible text, so speech-input users can say what they see. */}
        <Link
          to="/"
          className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-3 focus-visible:outline-brand-500"
        >
          <img
            src={LOGO_MARK_1X}
            srcSet={`${LOGO_MARK_1X} 1x, ${LOGO_MARK_2X} 2x`}
            width={40}
            height={40}
            alt=""
            className="h-10 w-10 shrink-0"
          />
          {/* Very narrow phones show only the logo; screen readers still hear the name. */}
          <span className="sr-only min-[360px]:hidden">{t.school.name}</span>
          <span className="hidden min-w-0 leading-tight min-[360px]:block">
            <span className="line-clamp-2 block font-display text-[0.95rem] font-bold text-ink md:hidden">
              {t.school.shortName}
            </span>
            <span className="hidden font-display text-base font-bold whitespace-nowrap text-ink md:block">{t.school.name}</span>
            <span className="hidden text-xs text-ink/70 md:block">
              {t.school.established} · {t.school.area}
            </span>
          </span>
        </Link>

        <nav aria-label={t.nav.label} className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.id}>
                <Link to={l.href} className={linkClass(l.id)} aria-current={active === l.id ? 'true' : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LangToggle />
          <ButtonLink to="/admission" size="sm" className="hidden xl:inline-flex">
            {t.common.applyOnline}
          </ButtonLink>
          <button
            ref={toggleRef}
            type="button"
            className="grid h-11 w-11 place-items-center rounded-xl text-ink ring-1 ring-brand-200 hover:bg-brand-50 focus-visible:outline-3 focus-visible:outline-brand-500 xl:hidden"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {open && (
        <>
          <div
            aria-hidden
            className="fixed inset-x-0 top-16 bottom-0 bg-ink/40 motion-safe:animate-[fade-up_0.2s_ease-out] md:top-[4.5rem] xl:hidden"
            onClick={() => setOpen(false)}
          />
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-brand-100 bg-white shadow-xl motion-safe:animate-fade-up xl:hidden"
          >
            <Container className="py-4">
              <nav aria-label={t.nav.label}>
                <ul className="divide-y divide-brand-100">
                  {links.map((l) => (
                    <li key={l.id}>
                      <Link
                        to={l.href}
                        aria-current={active === l.id ? 'true' : undefined}
                        className={cx(
                          'flex min-h-12 items-center justify-between rounded-lg px-2 text-lg font-medium',
                          'focus-visible:outline-3 focus-visible:outline-brand-500',
                          active === l.id ? 'text-brand-800' : 'text-ink',
                        )}
                      >
                        {l.label}
                        <ArrowRight aria-hidden className="h-4 w-4 text-brand-500" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-4 grid gap-3 pb-[env(safe-area-inset-bottom)] sm:grid-cols-2">
                <ButtonLink to="/admission" block>
                  {t.common.applyOnline}
                </ButtonLink>
                <ButtonLink to={SCHOOL.phoneHref} variant="secondary" block icon={<Phone aria-hidden className="h-4 w-4" />}>
                  {t.nav.callLine.replace('{phone}', t.school.phone)}
                </ButtonLink>
              </div>
            </Container>
          </div>
        </>
      )}
    </header>
  )
}
