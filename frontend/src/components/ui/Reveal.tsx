import { useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * Fades its children up the first time they scroll into view.
 * CSS only hides content when JS runs and the visitor allows motion (see [data-reveal] in index.css).
 */
export default function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const el = ref.current
    if (shown || !el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [shown])

  return (
    <div ref={ref} data-reveal={shown ? 'shown' : 'hidden'} className={className}>
      {children}
    </div>
  )
}
