import { AnimatePresence, motion, useAnimate } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'
import { DUR, EASE } from '../../lib/motion.js'
import { useIntro } from '../../lib/useIntro.js'

// Seconds (spec D timeline). The hero and nav run their own parts of the same clock.
const HAIRLINE = { at: 0, duration: 0.6, fadeAt: 0.55, fadeDuration: 0.25 }
const BLADES = { at: 0.5, duration: DUR.shutter }
const SHUTTER_OPEN_MS = 1400
// Last hero/nav entrance ends at 2.5s (nav: 1.9s + 0.6s).
const INTRO_END_MS = 2500
const SKIP_EVENTS = ['wheel', 'touchstart', 'pointerdown', 'keydown']

function Shutter({ onOpen }) {
  const [scope, animate] = useAnimate()

  useEffect(() => {
    const controls = animate([
      ['[data-intro="hairline"]', { scaleX: 1 }, { duration: HAIRLINE.duration, ease: EASE.shutter, at: HAIRLINE.at }],
      ['[data-intro="hairline"]', { opacity: 0 }, { duration: HAIRLINE.fadeDuration, ease: EASE.soft, at: HAIRLINE.fadeAt }],
      ['[data-intro="blade-top"]', { y: '-101%' }, { duration: BLADES.duration, ease: EASE.shutter, at: BLADES.at }],
      ['[data-intro="blade-bottom"]', { y: '101%' }, { duration: BLADES.duration, ease: EASE.shutter, at: BLADES.at }],
    ])
    const timer = window.setTimeout(onOpen, SHUTTER_OPEN_MS)
    return () => {
      window.clearTimeout(timer)
      controls.stop()
    }
  }, [animate, onOpen])

  return (
    <motion.div
      ref={scope}
      aria-hidden="true"
      className="fixed inset-0 z-intro"
      exit={{ opacity: 0, pointerEvents: 'none', transition: { duration: DUR.reduced, ease: EASE.soft } }}
    >
      {/* The blades overlap by 1px so no seam shows at fractional viewport heights. */}
      <motion.div
        data-intro="blade-top"
        initial={{ y: '0%' }}
        className="absolute inset-x-0 top-0 bottom-[calc(50%-1px)] bg-ink"
      />
      <motion.div
        data-intro="blade-bottom"
        initial={{ y: '0%' }}
        className="absolute inset-x-0 top-1/2 bottom-0 bg-ink"
      />
      <motion.div
        data-intro="hairline"
        initial={{ scaleX: 0 }}
        className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-brass"
      />
    </motion.div>
  )
}

/**
 * Two-blade shutter preloader: once per session, never under reduced motion.
 * The page is already rendered underneath; any wheel, touch, key or click skips to the final state.
 */
export default function Intro() {
  const { playIntro, introDone, finish } = useIntro()
  const [shutterOpen, setShutterOpen] = useState(false)
  const open = useCallback(() => setShutterOpen(true), [])
  const active = playIntro && !introDone

  useEffect(() => {
    if (!active) return undefined
    const timer = window.setTimeout(finish, INTRO_END_MS)
    const options = { capture: true, passive: true }
    SKIP_EVENTS.forEach((type) => window.addEventListener(type, finish, options))
    return () => {
      window.clearTimeout(timer)
      SKIP_EVENTS.forEach((type) => window.removeEventListener(type, finish, options))
    }
  }, [active, finish])

  return <AnimatePresence>{active && !shutterOpen && <Shutter onOpen={open} />}</AnimatePresence>
}
