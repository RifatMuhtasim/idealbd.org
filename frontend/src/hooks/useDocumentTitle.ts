import { useEffect } from 'react'
import { useLang } from '../lang-context'
import { setMeta } from '../seo/head'

/**
 * Sets the browser tab title and the page's description (plus their Open Graph / Twitter copies)
 * while the calling page is shown. Without a description, the site-wide one is used.
 */
export function useDocumentTitle(title: string, description?: string) {
  const { t } = useLang()
  const desc = description ?? t.meta.description

  useEffect(() => {
    document.title = title
    setMeta('name', 'description', desc)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', desc)
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', desc)
  }, [title, desc])
}
