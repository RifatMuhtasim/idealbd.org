import { ArrowRight, FileText, Smartphone } from 'lucide-react'
import { fill } from '../admission/lib/text'
import { LOGO_MARK_1X, LOGO_MARK_2X } from '../brand'
import { formatNumber } from '../format'
import { useLang } from '../lang-context'
import Badge from './ui/Badge'
import { ButtonLink } from './ui/Button'
import Section from './ui/Section'
import SectionHeading from './ui/SectionHeading'

export default function Admission() {
  const { t, lang } = useLang()
  const a = t.admission
  const n = t.notice

  return (
    <Section id="admission" tone="white" labelledBy="admission-title">
      <SectionHeading id="admission-title" eyebrow={a.eyebrow} title={a.title} subtitle={a.subtitle} />

      {(n.session || n.deadline) && (
        <div className="-mt-6 mb-12 flex flex-wrap justify-center gap-3 md:-mt-10">
          {n.session && <Badge>{fill(n.badge, { session: n.session })}</Badge>}
          {n.deadline && <Badge tone="brand">{fill(n.deadlineText, { deadline: n.deadline })}</Badge>}
        </div>
      )}

      {/* Vertical on mobile, horizontal with a connecting line from md up. */}
      <ol className="relative grid gap-8 md:grid-cols-4 md:gap-6">
        <span aria-hidden className="absolute top-6 right-[12.5%] left-[12.5%] hidden h-0.5 bg-brand-200 md:block" />
        {a.steps.map((s, i) => (
          <li key={s.title} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
            {i < a.steps.length - 1 && (
              <span aria-hidden className="absolute top-12 bottom-[-2rem] left-6 w-0.5 bg-brand-200 md:hidden" />
            )}
            <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand-700 font-display text-lg font-bold text-white ring-8 ring-white">
              {formatNumber(i + 1, lang)}
            </span>
            <div>
              <h3 className="font-display text-h3 font-bold text-ink">{s.title}</h3>
              <p className="mt-1.5 text-ink/70">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-16 grid gap-6 lg:grid-cols-[auto_1fr]">
        <div className="mx-auto w-full max-w-xs rounded-2xl bg-white p-6 text-center ring-1 ring-brand-200">
          <img
            src={LOGO_MARK_1X}
            srcSet={`${LOGO_MARK_1X} 1x, ${LOGO_MARK_2X} 2x`}
            width={48}
            height={48}
            alt=""
            loading="lazy"
            className="mx-auto h-12 w-12"
          />
          <img
            src="/admission-qr.png"
            alt={a.qrAlt}
            width={192}
            height={192}
            loading="lazy"
            className="mx-auto mt-4 w-44"
          />
          <p className="mt-4 font-display text-lg font-bold text-ink">{a.qrTitle}</p>
          <p className="mt-1 text-sm text-ink/70">{a.qrText}</p>
        </div>

        <div className="flex flex-col justify-center gap-8 rounded-2xl bg-brand-50 p-6 ring-1 ring-brand-100 sm:p-8 md:p-10">
          <div>
            <p className="flex items-center gap-2 font-semibold text-brand-800">
              <Smartphone aria-hidden className="h-5 w-5" />
              {a.onPhone}
            </p>
            <p className="mt-2 max-w-lg text-ink/70">{a.onPhoneText}</p>
            <ButtonLink
              to="/admission"
              size="lg"
              wrap
              className="mt-5"
              icon={<ArrowRight aria-hidden className="order-last h-5 w-5" />}
            >
              {a.startOnline}
            </ButtonLink>
          </div>

          {a.documents.length > 0 && (
            <div>
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                <FileText aria-hidden className="h-5 w-5 text-brand-700" />
                {a.documentsTitle}
              </h3>
              <ul className="mt-3 grid gap-2 text-ink/75 sm:grid-cols-2">
                {a.documents.map((d) => (
                  <li key={d} className="flex gap-2">
                    <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </Section>
  )
}
