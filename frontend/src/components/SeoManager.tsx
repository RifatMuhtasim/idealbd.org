import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { SCHOOL } from '../data/content'
import { useLang } from '../lang-context'

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = value
}

function setLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`
  let el = document.head.querySelector<HTMLLinkElement>(selector)
  if (!el) {
    el = document.createElement('link')
    el.rel = rel
    if (hreflang) el.hreflang = hreflang
    document.head.appendChild(el)
  }
  el.href = href
}

/**
 * Keeps the per-language metadata in <head> in step with the current page and language:
 * description, Open Graph / Twitter text, og:locale, canonical URL and hreflang alternates.
 * (index.html carries the English defaults for crawlers that don't run JavaScript.)
 */
export default function SeoManager() {
  const { pathname } = useLocation()
  const { t, lang } = useLang()

  useEffect(() => {
    const base = `${SCHOOL.url}${pathname}`
    const bnUrl = `${base}?lang=bn`
    const canonical = lang === 'bn' ? bnUrl : base

    setMeta('name', 'description', t.meta.description)
    setMeta('property', 'og:title', t.meta.title)
    setMeta('property', 'og:description', t.meta.description)
    setMeta('property', 'og:url', canonical)
    setMeta('property', 'og:locale', lang === 'bn' ? 'bn_BD' : 'en_US')
    setMeta('property', 'og:locale:alternate', lang === 'bn' ? 'en_US' : 'bn_BD')
    setMeta('name', 'twitter:title', t.meta.title)
    setMeta('name', 'twitter:description', t.meta.description)

    setLink('canonical', canonical)
    setLink('alternate', base, 'en')
    setLink('alternate', bnUrl, 'bn')
    setLink('alternate', base, 'x-default')
  }, [pathname, lang, t])

  return null
}
