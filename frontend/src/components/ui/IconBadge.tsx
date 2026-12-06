import type { LucideIcon } from 'lucide-react'
import { cx } from './cx'

type Props = {
  icon: LucideIcon
  size?: 'sm' | 'md' | 'lg'
  tone?: 'brand' | 'dark' | 'plain'
  /** Overrides the background tint, e.g. a class-level colour. */
  className?: string
}

const BOX = { sm: 'h-10 w-10 rounded-lg', md: 'h-12 w-12 rounded-xl', lg: 'h-14 w-14 rounded-2xl' }
const ICON = { sm: 'h-5 w-5', md: 'h-6 w-6', lg: 'h-7 w-7' }
const TONE = {
  brand: 'bg-brand-50 text-brand-700',
  dark: 'bg-white/10 text-brand-300',
  plain: 'text-brand-700',
}

/** A Lucide icon in a rounded square. Decorative: the text next to it carries the meaning. */
export default function IconBadge({ icon: Icon, size = 'md', tone = 'brand', className }: Props) {
  return (
    <span aria-hidden className={cx('grid shrink-0 place-items-center', BOX[size], TONE[tone], className)}>
      <Icon className={ICON[size]} strokeWidth={1.75} />
    </span>
  )
}
