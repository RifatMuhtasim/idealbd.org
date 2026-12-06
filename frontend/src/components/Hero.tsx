import { Link } from 'react-router'
import { useLang } from '../lang-context'

export default function Hero() {
  const { t, lang } = useLang()

  return (
    <section id="home" className="relative overflow-hidden">
      {/* playful background shapes */}
      <div className="pointer-events-none absolute -left-16 top-10 h-48 w-48 rounded-full bg-sun/40 blur-2xl" />
      <div className="pointer-events-none absolute -right-10 bottom-0 h-64 w-64 rounded-full bg-sky/30 blur-2xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
        <div>
          <span className="inline-block rounded-full bg-leaf/15 px-4 py-1 text-sm font-bold text-leaf">
            {t.hero.badge}
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            {t.hero.titleStart} <span className="text-coral">{t.hero.titleIdeal}</span>{' '}
            <span className="text-brand">{t.hero.titleKg}</span> {t.hero.titleEnd}
          </h1>
          <p className="mt-5 max-w-lg text-lg text-ink/70">
            {t.school.tagline}
            {lang === 'bn' ? '।' : '.'} {t.hero.text}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/admission"
              className="rounded-full bg-coral px-7 py-3 font-bold text-white shadow-lg shadow-coral/30 transition hover:-translate-y-0.5"
            >
              {t.hero.enroll}
            </Link>
            <Link
              to="/#programs"
              className="rounded-full border-2 border-ink/15 px-7 py-3 font-bold transition hover:border-brand hover:text-brand-dark"
            >
              {t.hero.programs}
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="grid grid-cols-2 gap-4">
            {[
              { emoji: '🎈', bg: 'bg-coral', rotate: '-rotate-3' },
              { emoji: '🖍️', bg: 'bg-sun', rotate: 'rotate-2' },
              { emoji: '🔤', bg: 'bg-sky', rotate: 'rotate-3' },
              { emoji: '🌈', bg: 'bg-leaf', rotate: '-rotate-2' },
            ].map((tile) => (
              <div
                key={tile.emoji}
                className={`${tile.bg} ${tile.rotate} grid aspect-square place-items-center rounded-3xl text-6xl shadow-xl transition hover:rotate-0 hover:scale-105`}
              >
                {tile.emoji}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <dl className="grid grid-cols-2 gap-4 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-4">
          {t.stats.map((s) => (
            <div key={s.label} className="flex flex-col text-center">
              <dt className="order-2 text-sm font-semibold text-ink/60">{s.label}</dt>
              <dd className="font-display text-3xl font-extrabold text-brand">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
