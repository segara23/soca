import { AnimatePresence, motion } from 'motion/react'
import { cn } from '../../lib/cn.js'
import { useReduced } from '../../lib/hooks.js'
import { DUR, EASE } from '../../lib/motion.js'

/**
 * Text/number that rolls when `value` changes: old one exits upward (yPercent 0 → −100),
 * new one enters from below (100 → 0), 500ms expo. Reduced motion: instant swap.
 * The visible copy is aria-hidden; screen readers read a stable sr-only copy.
 */
export function RollNumber({ value, className, duration = DUR.ui }) {
  const reduced = useReduced()
  const text = String(value)

  if (reduced) return <span className={className}>{text}</span>

  const transition = { duration, ease: EASE.expo }
  return (
    <span className={cn('relative inline-flex overflow-clip align-bottom', className)}>
      <span className="sr-only">{text}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={text}
          aria-hidden="true"
          className="inline-block"
          initial={{ y: '100%' }}
          animate={{ y: '0%', transition }}
          exit={{ y: '-100%', transition }}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
