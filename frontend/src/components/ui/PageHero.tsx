import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { SCHOOL } from '../../data/content'
import { useLang } from '../../lang-context'
import { useJsonLd } from '../../seo/head'
import Container from './Container'
import { cx } from './cx'

export type Crumb = { label: string; to?: string }

type Props = {
  eyebrow?: string
  title: string
  subtitle?: string
  /** The trail after "Home"; the last item is the current page. */
  crumbs?: Crumb[]
  /** Extra content under the subtitle (badges, buttons). */
  children?: ReactNode
  /** Shown before the eyebrow, e.g. a class icon. */
  media?: ReactNode
  /** A right-hand column on wide screens (stacks below on phones), e.g. an "at a glance" card. */
  side?: ReactNode
}

/** The top band of an inner page: breadcrumb, eyebrow, the page's h1 and a short subtitle. */
export default function PageHero({ eyebrow, title, subtitle, crumbs = [], children, media, side }: Props) {
  const { t } = useLang()
  const { pathname } = useLocation()
  const trail: Crumb[] = [{ label: t.classPage.home, to: '/' }, ...crumbs]

  // BreadcrumbList structured data, so search results can show the trail.
  useJsonLd('breadcrumb-jsonld', {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: `${SCHOOL.url}${c.to ?? pathname}`,
    })),
  })

  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden border-b border-brand-100 bg-brand-50">
      <div aria-hidden className="bg-dots absolute inset-0 [mask-image:linear-gradient(to_bottom,black_30%,transparent)]" />
      <div aria-hidden className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand-100/70 blur-3xl" />
      <Container className="relative py-10 md:py-16">
        <nav aria-label={t.classPage.breadcrumb}>
          <ol className="flex flex-wrap items-center gap-1 text-sm text-ink/70">
            {trail.map((c, i) => {
              const last = i === trail.length - 1
              return (
                <li key={`${i}-${c.label}`} className="flex items-center gap-1">
                  {c.to && !last ? (
                    <Link
                      to={c.to}
                      className="rounded px-0.5 hover:text-brand-800 hover:underline focus-visible:outline-2 focus-visible:outline-brand-500"
                    >
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current={last ? 'page' : undefined} className={last ? 'font-semibold text-ink' : undefined}>
                      {c.label}
                    </span>
                  )}
                  {!last && <ChevronRight aria-hidden className="h-3.5 w-3.5 text-ink/40" />}
                </li>
              )
            })}
          </ol>
        </nav>

        <div className={cx('mt-6 grid gap-10 md:mt-8', !!side && 'lg:grid-cols-[minmax(0,1fr)_23rem] lg:items-center lg:gap-14')}>
          <div className="max-w-3xl">
            {(media || eyebrow) && (
              <div className="flex items-center gap-4">
                {media}
                {eyebrow && <p className="eyebrow text-brand-700">{eyebrow}</p>}
              </div>
            )}
            <h1 id="page-title" tabIndex={-1} className="mt-4 font-display text-h1 font-extrabold text-ink outline-none">
              {title}
            </h1>
            {subtitle && <p className="mt-4 max-w-2xl text-lg text-ink/75 md:text-xl">{subtitle}</p>}
            {children}
          </div>
          {side}
        </div>
      </Container>
    </section>
  )
}
