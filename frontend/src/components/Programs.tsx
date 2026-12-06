import { useLang } from '../lang-context'
import SectionTitle from './SectionTitle'

export default function Programs() {
  const { t } = useLang()

  return (
    <section id="programs" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle
          eyebrow={t.programs.eyebrow}
          title={t.programs.title}
          subtitle={t.programs.subtitle}
        />

        <div className="grid gap-6 md:grid-cols-3">
          {t.programs.items.map((p) => (
            <article
              key={p.title}
              className="group rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div
                className={`${p.color} grid h-16 w-16 place-items-center rounded-2xl text-3xl transition group-hover:rotate-6`}
              >
                {p.emoji}
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold">{p.title}</h3>
              <p className="mt-1 text-sm font-bold text-brand-dark">{p.age}</p>
              <p className="mt-3 text-ink/70">{p.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
