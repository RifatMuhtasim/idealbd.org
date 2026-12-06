import type { ReactNode } from 'react'
import Container from './Container'
import { cx } from './cx'

export type SectionTone = 'white' | 'tint' | 'dark'

const TONES: Record<SectionTone, string> = {
  white: 'bg-white',
  tint: 'bg-surface',
  dark: 'bg-brand-950 text-white',
}

type Props = {
  id?: string
  tone?: SectionTone
  /** id of the heading that names this section (for aria-labelledby). */
  labelledBy?: string
  className?: string
  children: ReactNode
}

/** A page section with consistent vertical rhythm and background tone. */
export default function Section({ id, tone = 'white', labelledBy, className, children }: Props) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cx('py-20 md:py-28', TONES[tone], className)}>
      <Container>{children}</Container>
    </section>
  )
}
