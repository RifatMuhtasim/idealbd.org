import { useEffect, useState, type ReactNode } from 'react'
import { content, type Lang } from './data/content'
import { LangContext, type LangContextValue } from './lang-context'

const STORAGE_KEY = 'iks-lang'

function initialLang(): Lang {
  const saved = localStorage.getItem(STORAGE_KEY)
  return saved === 'bn' || saved === 'en' ? saved : 'en'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    // `lang` on <html> drives the Bangla font switch in index.css.
    document.documentElement.lang = lang
    document.title = content[lang].school.name
    localStorage.setItem(STORAGE_KEY, lang)
  }, [lang])

  const value: LangContextValue = {
    lang,
    t: content[lang],
    toggleLang: () => setLang((l) => (l === 'en' ? 'bn' : 'en')),
  }

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}
