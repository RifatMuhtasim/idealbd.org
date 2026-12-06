import { useCallback, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from 'react'
import { content, type Lang } from './data/content'
import { LangContext, type LangContextValue } from './lang-context'

const STORAGE_KEY = 'iks-lang'
const QUERY_KEY = 'lang'

const isLang = (v: unknown): v is Lang => v === 'en' || v === 'bn'

function fromQuery(): Lang | null {
  const v = new URLSearchParams(window.location.search).get(QUERY_KEY)
  return isLang(v) ? v : null
}

function fromStorage(): Lang | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return isLang(v) ? v : null
  } catch {
    return null // storage blocked (private mode, strict settings)
  }
}

function save(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // Not saved; the choice still applies to this visit.
  }
}

/** ?lang= wins (shared links and search results), then the saved choice, then the browser's language. */
function initialLang(): Lang {
  return fromQuery() ?? fromStorage() ?? (navigator.language?.toLowerCase().startsWith('bn') ? 'bn' : 'en')
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  // `lang` on <html> drives the Bangla fonts and sizes in index.css, and tells screen readers the language.
  // Set before paint (index.html's boot script already did this for the first load), so text never re-flows.
  useLayoutEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  useEffect(() => save(lang), [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    // Keep a ?lang= link in the address bar in step with the choice, so a reload doesn't switch back.
    const url = new URL(window.location.href)
    if (url.searchParams.has(QUERY_KEY)) {
      url.searchParams.set(QUERY_KEY, next)
      window.history.replaceState(window.history.state, '', url)
    }
  }, [])

  const value = useMemo<LangContextValue>(
    () => ({ lang, t: content[lang], setLang, toggleLang: () => setLang(lang === 'en' ? 'bn' : 'en') }),
    [lang, setLang],
  )

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}
