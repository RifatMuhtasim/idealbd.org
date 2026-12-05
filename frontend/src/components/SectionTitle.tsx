type Props = {
  eyebrow: string
  title: string
  subtitle?: string
  dark?: boolean
}

export default function SectionTitle({ eyebrow, title, subtitle, dark = false }: Props) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="font-bold uppercase tracking-widest text-coral">{eyebrow}</p>
      <h2 className={`mt-2 font-display text-3xl font-extrabold sm:text-4xl ${dark ? 'text-white' : ''}`}>{title}</h2>
      {subtitle && <p className={`mt-3 text-lg ${dark ? 'text-white/70' : 'text-ink/70'}`}>{subtitle}</p>}
    </div>
  )
}
