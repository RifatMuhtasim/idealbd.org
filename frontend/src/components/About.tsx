import { LOGO_HEIGHT, LOGO_URL, LOGO_WIDTH } from '../brand'
import { useLang } from '../lang-context'

export default function About() {
  const { t } = useLang()

  return (
    <section id="about" className="bg-white py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 md:grid-cols-2">
        <div className="relative">
          <div className="rounded-[2.5rem] bg-gradient-to-br from-sun via-coral to-brand p-2 shadow-xl">
            <div className="grid aspect-[4/3] place-items-center rounded-[2rem] bg-white p-6 sm:p-10">
              <img
                src={LOGO_URL}
                width={LOGO_WIDTH}
                height={LOGO_HEIGHT}
                alt={t.about.logoAlt}
                loading="lazy"
                className="h-full w-auto max-w-full object-contain"
              />
            </div>
          </div>
          <div className="absolute -bottom-6 -right-2 rounded-2xl bg-white px-5 py-4 shadow-lg sm:-right-6">
            <p className="font-display text-2xl font-extrabold text-leaf">{t.about.badgeValue}</p>
            <p className="text-sm font-semibold text-ink/60">{t.about.badgeLabel}</p>
          </div>
        </div>

        <div>
          <p className="font-bold uppercase tracking-widest text-coral">{t.about.eyebrow}</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
            {t.about.title}
          </h2>
          <p className="mt-5 text-lg text-ink/70">
            {t.about.text}
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-sky/10 p-5">
              <h3 className="font-display text-xl font-bold text-sky">{t.about.missionTitle}</h3>
              <p className="mt-2 text-ink/70">
                {t.about.mission}
              </p>
            </div>
            <div className="rounded-2xl bg-brand/10 p-5">
              <h3 className="font-display text-xl font-bold text-brand-dark">{t.about.visionTitle}</h3>
              <p className="mt-2 text-ink/70">
                {t.about.vision}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
