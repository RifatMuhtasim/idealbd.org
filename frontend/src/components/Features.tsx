import { useLang } from '../lang-context'
import SectionTitle from './SectionTitle'

export default function Features() {
  const { t } = useLang()

  return (
    <section id="why-us" className="bg-ink py-20 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle dark eyebrow={t.features.eyebrow} title={t.features.title} />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((f) => (
            <div
              key={f.title}
              className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 transition hover:bg-white/10"
            >
              <span className="text-4xl">{f.emoji}</span>
              <h3 className="mt-4 font-display text-xl font-bold text-sun">{f.title}</h3>
              <p className="mt-2 text-white/70">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
