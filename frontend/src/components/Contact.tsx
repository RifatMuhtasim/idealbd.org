import { useState, type FormEvent } from 'react'
import { useLang } from '../lang-context'
import SectionTitle from './SectionTitle'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const { t } = useLang()
  const f = t.contact.form

  // Frontend only: no backend yet, so we just show a thank-you message.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
    e.currentTarget.reset()
  }

  return (
    <section id="contact" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
        />

        <div className="grid gap-10 md:grid-cols-2">
          <ul className="space-y-4">
            {t.contact.info.map((i) => {
              const body = (
                <>
                  <span aria-hidden className="text-3xl">{i.icon}</span>
                  <div>
                    <p className="text-sm font-bold text-ink/50">{i.label}</p>
                    <p className="font-semibold">{i.value}</p>
                  </div>
                </>
              )
              const external = i.href?.startsWith('http')
              return (
                <li key={i.label}>
                  {i.href ? (
                    <a
                      href={i.href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="flex items-center gap-4 rounded-2xl bg-cream p-5 ring-brand transition hover:ring-2 hover:text-brand-dark focus-visible:outline-4 focus-visible:outline-brand"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 rounded-2xl bg-cream p-5">{body}</div>
                  )}
                </li>
              )
            })}
          </ul>

          <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl bg-cream p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-bold">{f.name}</span>
                <input
                  required
                  name="name"
                  className="mt-1 w-full rounded-xl border-2 border-ink/10 bg-white px-4 py-2.5 outline-none focus:border-brand"
                />
              </label>
              <label className="block">
                <span className="text-sm font-bold">{f.phone}</span>
                <input
                  required
                  type="tel"
                  name="phone"
                  className="mt-1 w-full rounded-xl border-2 border-ink/10 bg-white px-4 py-2.5 outline-none focus:border-brand"
                />
              </label>
            </div>
            <label className="block">
              <span className="text-sm font-bold">{f.email}</span>
              <input
                type="email"
                name="email"
                className="mt-1 w-full rounded-xl border-2 border-ink/10 bg-white px-4 py-2.5 outline-none focus:border-brand"
              />
            </label>
            <label className="block">
              <span className="text-sm font-bold">{f.message}</span>
              <textarea
                required
                name="message"
                rows={4}
                className="mt-1 w-full rounded-xl border-2 border-ink/10 bg-white px-4 py-2.5 outline-none focus:border-brand"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-full bg-brand-dark px-6 py-3 font-bold text-white transition hover:bg-brand-dark/90"
            >
              {f.submit}
            </button>
            {sent && (
              <p role="status" className="text-center font-semibold text-leaf">
                {f.thanks}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
