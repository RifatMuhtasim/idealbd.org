import type { Lang } from '../data/content'
import { useLang } from '../lang-context'
import { cx } from './ui/cx'

const OPTIONS: { lang: Lang; label: string }[] = [
  { lang: 'en', label: 'EN' },
  { lang: 'bn', label: 'বাংলা' },
]

/** Compact segmented control for the site language. */
export default function LangToggle({ className }: { className?: string }) {
  const { lang, setLang, t } = useLang()

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cx('inline-flex shrink-0 rounded-xl bg-white p-0.5 ring-1 ring-brand-200', className)}
    >
      {OPTIONS.map((o) => {
        const active = lang === o.lang
        return (
          <button
            key={o.lang}
            type="button"
            lang={o.lang}
            aria-pressed={active}
            title={o.lang === 'en' ? t.nav.english : t.nav.bangla}
            onClick={() => setLang(o.lang)}
            className={cx(
              // The font stacks fall back to the right script on their own (Inter → Hind Siliguri and back).
              'min-h-10 min-w-11 rounded-[0.625rem] px-2.5 text-sm font-semibold transition-colors',
              'focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-brand-500',
              active ? 'bg-brand-700 text-white shadow-sm' : 'text-brand-800 hover:bg-brand-50',
              // On English pages, draw "বাংলা" with the system font so the page doesn't download a Bangla web font for one word.
              o.lang === 'bn' && lang === 'en' && 'font-[system-ui,sans-serif]',
            )}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
