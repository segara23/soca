import Lenis from 'lenis'
import { useReducedMotion } from 'motion/react'
import { useEffect } from 'react'
import { setActiveLenis } from './scroll.js'

/**
 * Creates one Lenis instance for the page (autoRaf, native scroll, so motion's useScroll works unchanged).
 * Under prefers-reduced-motion no Lenis exists at all. Helpers live in ./scroll.js.
 */
export function SmoothScroll({ children }) {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return undefined
    const instance = new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false, autoRaf: true })
    setActiveLenis(instance)
    return () => {
      instance.destroy()
      setActiveLenis(null)
    }
  }, [reduced])

  return children
}
