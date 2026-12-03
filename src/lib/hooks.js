import { useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { getLenis } from './scroll.js'

export const MQ = {
  desktop: '(min-width: 64rem)',
  pointerFine: '(hover: hover) and (pointer: fine)',
  reducedMotion: '(prefers-reduced-motion: reduce)',
}

/** Live boolean for a CSS media query. */
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const list = window.matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    [query],
  )
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
}

/** true at ≥1024px (Tailwind `lg`). */
export function useIsDesktop() {
  return useMediaQuery(MQ.desktop)
}

/** true for a mouse/trackpad: (hover: hover) and (pointer: fine). */
export function usePointerFine() {
  return useMediaQuery(MQ.pointerFine)
}

/** Strict boolean version of motion's useReducedMotion (which can return null). */
export function useReduced() {
  return Boolean(useReducedMotion())
}

/**
 * Returns the id (from `ids`) of the element crossing the viewport band, or null when none is.
 * Default band is the middle 10% of the viewport.
 */
export function useActiveSection(ids, { rootMargin = '-45% 0px -45% 0px' } = {}) {
  const [active, setActive] = useState(null)
  const key = ids.join('|')

  useEffect(() => {
    const list = key ? key.split('|') : []
    const elements = list.map((id) => document.getElementById(id)).filter(Boolean)
    if (!elements.length) return undefined
    const visible = new Set()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }
        setActive(list.find((id) => visible.has(id)) ?? null)
      },
      { rootMargin },
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [key, rootMargin])

  return active
}

const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

function focusableIn(node) {
  return [...node.querySelectorAll(FOCUSABLE)].filter(
    (element) => !element.closest('[inert]') && element.getClientRects().length > 0,
  )
}

/**
 * While `active`: focuses the first focusable element inside `ref` (or the container itself),
 * keeps Tab / Shift+Tab inside, calls `onEscape` on Esc, and on deactivate/unmount
 * returns focus to whatever was focused before (the trigger).
 */
export function useFocusTrap(ref, active, onEscape) {
  const escapeRef = useRef(onEscape)

  useEffect(() => {
    escapeRef.current = onEscape
  })

  useEffect(() => {
    const node = ref.current
    if (!active || !node) return undefined
    const previous = document.activeElement

    const first = focusableIn(node)[0]
    if (first) first.focus({ preventScroll: true })
    else {
      if (!node.hasAttribute('tabindex')) node.setAttribute('tabindex', '-1')
      node.focus({ preventScroll: true })
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        escapeRef.current?.()
        return
      }
      if (event.key !== 'Tab') return
      const items = focusableIn(node)
      if (!items.length) {
        event.preventDefault()
        return
      }
      const firstItem = items[0]
      const lastItem = items[items.length - 1]
      const current = document.activeElement
      if (event.shiftKey && (current === firstItem || !node.contains(current))) {
        event.preventDefault()
        lastItem.focus()
      } else if (!event.shiftKey && (current === lastItem || !node.contains(current))) {
        event.preventDefault()
        firstItem.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true })
    }
  }, [ref, active])
}

/** While `active`: stops Lenis and locks page scroll (works with and without Lenis). */
export function useLockScroll(active) {
  useEffect(() => {
    if (!active) return undefined
    const lenis = getLenis()
    const root = document.documentElement
    const previous = root.style.overflow
    lenis?.stop()
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previous
      lenis?.start()
    }
  }, [active])
}
