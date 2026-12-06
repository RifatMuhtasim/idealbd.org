import { ArrowRight, House } from 'lucide-react'
import { useEffect } from 'react'
import { ButtonLink } from '../components/ui/Button'
import Container from '../components/ui/Container'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLang } from '../lang-context'

/** Shown for unknown URLs. Marked noindex, since the server answers every path with the app. */
export default function NotFound() {
  const { t, lang } = useLang()
  useDocumentTitle(t.meta.notFoundTitle)

  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  return (
    <section aria-labelledby="not-found-title" className="bg-brand-50">
      <Container className="flex min-h-[60svh] flex-col items-center justify-center py-20 text-center">
        <p className="font-display text-6xl font-extrabold text-brand-500">{lang === 'bn' ? '৪০৪' : '404'}</p>
        <h1 id="not-found-title" className="mt-4 font-display text-h2 font-extrabold text-ink">
          {t.notFound.title}
        </h1>
        <p className="mt-3 max-w-md text-ink/70">{t.notFound.text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink to="/" icon={<House aria-hidden className="h-5 w-5" />}>
            {t.notFound.home}
          </ButtonLink>
          <ButtonLink to="/admission" variant="secondary" icon={<ArrowRight aria-hidden className="order-last h-5 w-5" />}>
            {t.notFound.apply}
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
