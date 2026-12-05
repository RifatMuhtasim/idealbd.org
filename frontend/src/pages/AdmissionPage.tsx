import { Link } from 'react-router'
import { useLang } from '../lang-context'

export default function AdmissionPage() {
  const { t } = useLang()
  const p = t.admissionPage

  return (
    <section className="relative overflow-hidden">
      {/* playful background shapes */}
      <div className="pointer-events-none absolute -top-10 -left-16 h-56 w-56 rounded-full bg-sun/40 blur-2xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-grape/20 blur-2xl" />

      <div className="relative mx-auto flex min-h-[calc(100vh-4.5rem)] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
        <div className="relative mb-8">
          <div className="grid h-32 w-32 rotate-3 place-items-center rounded-[2rem] bg-coral text-6xl shadow-xl">
            🚧
          </div>
          <span className="absolute -top-3 -right-6 animate-bounce text-4xl">🎈</span>
          <span className="absolute -bottom-4 -left-6 text-4xl">✏️</span>
        </div>

        <span className="inline-block rounded-full bg-sun px-5 py-1.5 font-bold">{p.badge}</span>

        <h1 className="mt-5 font-display text-4xl font-extrabold sm:text-5xl">{p.title}</h1>
        <p className="mt-5 max-w-xl text-lg text-ink/70">{p.text}</p>
        <p className="mt-3 max-w-xl text-ink/60">{p.meanwhile}</p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to="/#admission"
            className="rounded-full bg-coral px-7 py-3 font-bold text-white shadow-lg shadow-coral/30 transition hover:-translate-y-0.5"
          >
            {p.seeSteps}
          </Link>
          <Link
            to="/#contact"
            className="rounded-full border-2 border-ink/15 px-7 py-3 font-bold transition hover:border-grape hover:text-grape"
          >
            {p.contact}
          </Link>
        </div>

        <Link to="/" className="mt-8 font-semibold text-grape hover:underline">
          {p.back}
        </Link>
      </div>
    </section>
  )
}
