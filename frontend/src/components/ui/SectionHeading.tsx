import { cx } from './cx'

type Props = {
  /** Used as the h2's id, so the section can point at it with aria-labelledby. */
  id: string
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'center' | 'left'
  dark?: boolean
  className?: string
}

export default function SectionHeading({ id, eyebrow, title, subtitle, align = 'center', dark = false, className }: Props) {
  return (
    <div className={cx('mb-12 max-w-2xl md:mb-16', align === 'center' ? 'mx-auto text-center' : '', className)}>
      {eyebrow && <p className={cx('eyebrow', dark ? 'text-brand-300' : 'text-brand-700')}>{eyebrow}</p>}
      <h2
        id={id}
        tabIndex={-1}
        className={cx('mt-3 font-display text-h2 font-extrabold outline-none', dark ? 'text-white' : 'text-ink')}
      >
        {title}
      </h2>
      {subtitle && <p className={cx('mt-4 text-lg', dark ? 'text-brand-200' : 'text-ink/70')}>{subtitle}</p>}
    </div>
  )
}
