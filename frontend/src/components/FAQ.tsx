import { ChevronDown } from 'lucide-react'
import { useEffect } from 'react'
import { useLang } from '../lang-context'
import Section from './ui/Section'
import SectionHeading from './ui/SectionHeading'

const JSON_LD_ID = 'faq-jsonld'

export default function FAQ() {
  const { t, lang } = useLang()
  const f = t.faq

  // FAQPage structured data for search results, in the current language.
  useEffect(() => {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: lang,
      mainEntity: f.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    }
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.id = JSON_LD_ID
    el.textContent = JSON.stringify(data)
    document.getElementById(JSON_LD_ID)?.remove()
    document.head.appendChild(el)
    return () => el.remove()
  }, [f.items, lang])

  if (f.items.length === 0) return null

  return (
    <Section id="faq" tone="tint" labelledBy="faq-title">
      <SectionHeading id="faq-title" eyebrow={f.eyebrow} title={f.title} />
      <div className="mx-auto max-w-3xl divide-y divide-brand-100 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-brand-100">
        {f.items.map((item) => (
          <details key={item.q} className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-display text-lg font-semibold text-ink hover:bg-brand-50 focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-brand-500 [&::-webkit-details-marker]:hidden">
              {item.q}
              <ChevronDown aria-hidden className="h-5 w-5 shrink-0 text-brand-700 transition-transform group-open:rotate-180" />
            </summary>
            <p className="px-6 pb-6 text-ink/75">{item.a}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
