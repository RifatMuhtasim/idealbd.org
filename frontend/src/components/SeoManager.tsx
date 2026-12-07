import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { SCHOOL } from '../data/content'
import { useLang } from '../lang-context'
import { setLink, setMeta } from '../seo/head'

/**
 * Keeps the per-language links in <head> in step with the current page and language:
 * og:url, og:locale, canonical URL and hreflang alternates. Each page sets its own title and
 * description with useDocumentTitle. (index.html, and the per-route copies vite.config.ts
 * writes at build time, carry the English values for crawlers that don't run JavaScript.)
 */
export default function SeoManager() {
  const { pathname } = useLocation()
  const { lang } = useLang()

  useEffect(() => {
    const base = `${SCHOOL.url}${pathname}`
    const bnUrl = `${base}?lang=bn`
    const canonical = lang === 'bn' ? bnUrl : base

    setMeta('property', 'og:url', canonical)
    setMeta('property', 'og:locale', lang === 'bn' ? 'bn_BD' : 'en_US')
    setMeta('property', 'og:locale:alternate', lang === 'bn' ? 'en_US' : 'bn_BD')

    setLink('canonical', canonical)
    setLink('alternate', base, 'en')
    setLink('alternate', bnUrl, 'bn')
    setLink('alternate', base, 'x-default')
  }, [pathname, lang])

  return null
}
