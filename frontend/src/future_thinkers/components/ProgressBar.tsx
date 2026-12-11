import { cx } from '../../components/ui/cx'

/** Top/bottom slide progress indicator bar. */
export default function ProgressBar({ index, count, className }: { index: number; count: number; className?: string }) {
  return (
    <div aria-hidden className={cx('h-1 bg-brand-100', className)}>
      <div
        className="h-full bg-linear-to-r from-brand-700 via-brand-700 to-accent transition-[width] duration-300 ease-out motion-reduce:transition-none"
        style={{ width: `${((index + 1) / count) * 100}%` }}
      />
    </div>
  )
}
