import { cubicBezier } from 'motion'

/** Bezier arrays for motion's `ease`; mirror --ease-* in index.css. */
export const EASE = {
  expo: [0.16, 1, 0.3, 1],
  shutter: [0.76, 0, 0.24, 1],
  soft: [0.22, 1, 0.36, 1],
  island: [0.32, 0.72, 0, 1],
}

/** Same curves as plain functions (t → value), for APIs such as Lenis that need a function. */
export const easeFn = {
  expo: cubicBezier(...EASE.expo),
  shutter: cubicBezier(...EASE.shutter),
  soft: cubicBezier(...EASE.soft),
  island: cubicBezier(...EASE.island),
}

/** Seconds; mirror --dur-* in index.css. `reduced` is the reduced-motion fade. */
export const DUR = {
  tap: 0.12,
  reduced: 0.2,
  micro: 0.24,
  short: 0.4,
  ui: 0.5,
  text: 0.9,
  shutter: 0.9,
  image: 1.2,
  imageInner: 1.6,
}

export const STAGGER = {
  words: 0.06,
  chars: 0.04,
  rows: 0.06,
  cards: 0.08,
  cap: 0.48,
}

/** Default in-view trigger for small elements (headings, cards, figures). */
export const VIEWPORT = { once: true, amount: 0.25, margin: '0px 0px -10% 0px' }

/** Image frames are tall: reveal as soon as a sliver is in view so they never sit as empty boxes. */
export const VIEWPORT_IMAGE = { once: true, amount: 0.1, margin: '0px 0px -5% 0px' }

/** Per-item step so that (count - 1) * step never exceeds `cap`. */
export function staggerStep(count, step, cap = STAGGER.cap) {
  if (count <= 1) return 0
  return Math.min(step, cap / (count - 1))
}

/** Delay for item `index` with the total capped: min(index * step, cap). */
export function staggerDelay(index, step, cap = STAGGER.cap) {
  return Math.min(index * step, cap)
}

/** Reduced-motion transition used by every reveal. */
export const REDUCED_TRANSITION = { duration: DUR.reduced, ease: EASE.soft }

/**
 * Variants for a fade-up reveal ('hidden' → 'show').
 * Under reduced motion it becomes a 200ms opacity fade with no movement.
 */
export function fadeUpVariants({ reduced = false, y = 24, delay = 0, duration = DUR.text } = {}) {
  if (reduced) {
    return {
      hidden: { opacity: 0 },
      show: { opacity: 1, transition: { ...REDUCED_TRANSITION, delay: Math.min(delay, 0.1) } },
    }
  }
  return {
    hidden: { opacity: 0, y },
    show: { opacity: 1, y: 0, transition: { duration, ease: EASE.expo, delay } },
  }
}
