import { useEffect, useRef } from 'react'

/** Moves focus to the step's heading when the step appears, so screen readers announce it. */
export function useStepFocus<T extends HTMLElement = HTMLHeadingElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    window.scrollTo({ top: 0 })
    ref.current?.focus({ preventScroll: true })
  }, [])
  return ref
}
