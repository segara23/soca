import { useEffect, useRef, useSyncExternalStore } from 'react'
import { easeFn } from './motion.js'

// Module-level store for the single page Lenis instance (null under reduced motion or before mount).
let activeLenis = null
const listeners = new Set()

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** Called by <SmoothScroll> only. */
export function setActiveLenis(instance) {
  activeLenis = instance
  listeners.forEach((listener) => listener())
}

export function getLenis() {
  return activeLenis
}

/**
 * Returns the Lenis instance (null under reduced motion or before mount).
 * Optional `onScroll(lenis)` is subscribed to Lenis' scroll event (lenis.direction, lenis.scroll…).
 */
export function useLenis(onScroll) {
  const lenis = useSyncExternalStore(subscribe, getLenis, () => null)
  const callback = useRef(onScroll)

  useEffect(() => {
    callback.current = onScroll
  })

  useEffect(() => {
    if (!lenis) return undefined
    return lenis.on('scroll', (instance) => callback.current?.(instance))
  }, [lenis])

  return lenis
}

/**
 * Smooth-scrolls to `#id` (or the top for 'top' / ''), updates the hash with replaceState
 * and moves focus to the target for keyboard and screen-reader users.
 * Runs on the next frame so that an overlay closed in the same handler has released the scroll lock.
 */
export function scrollToId(id, { offset = 0, focus = true } = {}) {
  requestAnimationFrame(() => {
    const toTop = !id || id === 'top'
    const target = toTop ? null : document.getElementById(id)
    if (!toTop && !target) return

    if (activeLenis) {
      activeLenis.scrollTo(toTop ? 0 : target, {
        offset,
        duration: 1.4,
        easing: easeFn.expo,
        force: true,
      })
    } else if (toTop) {
      window.scrollTo({ top: 0 })
    } else {
      target.scrollIntoView({ block: 'start' })
    }

    history.replaceState(null, '', toTop ? `${location.pathname}${location.search}` : `#${id}`)

    if (focus && target) {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
    }
  })
}

/**
 * Spread onto an <a>: {...anchorProps('karya')} → href="#karya" + smooth scroll on plain clicks.
 * `onNavigate` runs first (e.g. close the mobile menu).
 */
export function anchorProps(id, onNavigate) {
  return {
    href: `#${id}`,
    onClick: (event) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      onNavigate?.()
      scrollToId(id)
    },
  }
}
