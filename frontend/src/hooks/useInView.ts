import { useEffect, useState } from 'react'

/** True while the element with this id is at least partly on screen. */
export function useInViewById(id: string): boolean {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = document.getElementById(id)
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [id])
  return inView
}
