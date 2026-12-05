import { useEffect } from 'react'
import { useLocation } from 'react-router'

/**
 * Router links like "/#about" don't scroll on their own.
 * Scroll to the hash target if there is one, otherwise to the top of the new page.
 */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash, key])

  return null
}
