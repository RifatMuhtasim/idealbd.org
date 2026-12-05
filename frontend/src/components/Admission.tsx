import { useLang } from '../lang-context'
import SectionTitle from './SectionTitle'

export default function Admission() {
  const { t } = useLang()

  return (
    <section id="admission" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle
          eyebrow={t.admission.eyebrow}
          title={t.admission.title}
          subtitle={t.admission.subtitle}
        />

        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
          <ol className="grid gap-5 sm:grid-cols-2">
            {t.admission.steps.map((s) => (
              <li key={s.step} className="flex gap-4 rounded-3xl bg-white p-6 shadow-sm">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sun font-display text-xl font-extrabold">
                  {s.step}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold">{s.title}</h3>
                  <p className="mt-1 text-ink/70">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mx-auto w-full max-w-xs rounded-3xl bg-gradient-to-br from-coral to-grape p-1 shadow-xl">
            <div className="rounded-[1.4rem] bg-white p-6 text-center">
              <img
                src="/admission-qr.png"
                alt={t.admission.qrAlt}
                className="mx-auto w-48"
                width={192}
                height={192}
              />
              <p className="mt-4 font-display text-xl font-bold">{t.admission.qrTitle}</p>
              <p className="mt-1 text-sm text-ink/60">
                {t.admission.qrText}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
