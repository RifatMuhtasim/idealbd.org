import { useLang } from '../lang-context'

/** Pill switch showing both languages; the active one is highlighted. */
export default function LangToggle({ className = '' }: { className?: string }) {
  const { lang, t, toggleLang } = useLang()

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={t.nav.switchLabel}
      title={t.nav.switchLabel}
      className={`relative inline-flex shrink-0 items-center rounded-full bg-ink/5 p-1 text-sm font-bold ring-1 ring-ink/10 transition hover:ring-brand ${className}`}
    >
      <span
        aria-hidden
        className={`absolute top-1 bottom-1 w-[calc(50%-0.25rem)] rounded-full bg-brand-dark shadow transition-all duration-300 ${
          lang === 'en' ? 'left-1' : 'left-1/2'
        }`}
      />
      <span
        className={`relative z-10 w-12 py-1 sm:w-14 text-center transition-colors ${lang === 'en' ? 'text-white' : 'text-ink/70'}`}
        style={{ fontFamily: 'Nunito, sans-serif' }}
      >
        EN
      </span>
      <span
        className={`relative z-10 w-12 py-1 sm:w-14 text-center transition-colors ${lang === 'bn' ? 'text-white' : 'text-ink/70'}`}
        style={{ fontFamily: '"Hind Siliguri", sans-serif' }}
      >
        বাংলা
      </span>
    </button>
  )
}
