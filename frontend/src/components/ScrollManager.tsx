import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { useReducedMotion } from '../hooks/useReducedMotion'

/**
 * Router links like "/#about" don't scroll on their own. Scroll to the hash target if there is one
 * (the sticky header offset comes from scroll-padding-top in index.css) and move keyboard focus to
 * its heading; otherwise go to the top of the new page.
 */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const reduced = useReducedMotion()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
        const heading = el.matches('h1, h2') ? el : el.querySelector<HTMLElement>('h1, h2')
        if (heading) {
          if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1')
          heading.focus({ preventScroll: true })
        }
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key, reduced])

  return null
}
