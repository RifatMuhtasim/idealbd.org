import type { ReactNode } from 'react'
import { cx } from './cx'

type Props = {
  as?: 'div' | 'article' | 'li'
  className?: string
  children: ReactNode
}

/** White surface with a hairline ring and soft shadow. */
export default function Card({ as: Tag = 'div', className, children }: Props) {
  return <Tag className={cx('rounded-2xl bg-white p-6 shadow-sm ring-1 ring-brand-100', className)}>{children}</Tag>
}
