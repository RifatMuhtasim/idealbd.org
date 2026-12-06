import { useEffect, useRef } from 'react'

/** Moves focus to the step's heading when the step appears, so screen readers announce it. */
export function useStepFocus<T extends HTMLElement = HTMLHeadingElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    // Instant: a smooth scroll (CSS scroll-behavior) gets cut short when the step's height changes.
    window.scrollTo({ top: 0, behavior: 'instant' })
    ref.current?.focus({ preventScroll: true })
  }, [])
  return ref
}
