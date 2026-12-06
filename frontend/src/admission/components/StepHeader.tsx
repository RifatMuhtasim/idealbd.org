import type { Ref } from 'react'

type Props = {
  headingRef: Ref<HTMLHeadingElement>
  eyebrow?: string
  title: string
  subtitle?: string
}

export default function StepHeader({ headingRef, eyebrow, title, subtitle }: Props) {
  return (
    <header className="mb-6">
      {eyebrow && (
        <span className="inline-block rounded-full bg-accent-50 px-3.5 py-1 text-sm font-semibold text-accent-800 ring-1 ring-accent/40">
          {eyebrow}
        </span>
      )}
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="mt-3 font-display text-3xl leading-tight font-extrabold text-ink outline-none sm:text-4xl"
      >
        {title}
      </h1>
      {subtitle && <p className="mt-2 text-ink/70">{subtitle}</p>}
    </header>
  )
}
