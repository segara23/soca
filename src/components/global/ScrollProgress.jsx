import { motion, useScroll } from 'motion/react'
import { useReduced } from '../../lib/hooks.js'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const reduced = useReduced()
  if (reduced) return null

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-nav h-px origin-left bg-brass"
      style={{ scaleX: scrollYProgress }}
    />
  )
}
