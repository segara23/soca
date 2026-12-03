import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { site } from '../../data/site.js'
import { useActiveSection, useReduced } from '../../lib/hooks.js'
import { DUR, EASE, REDUCED_TRANSITION } from '../../lib/motion.js'
import { RollNumber } from '../ui/RollNumber.jsx'

const FRAMES = site.frames
const IDS = FRAMES.map((frame) => frame.id)
const TOTAL = String(FRAMES.length).padStart(2, '0')

export default function FrameCounter() {
  const active = useActiveSection(IDS)
  const reduced = useReduced()
  const [last, setLast] = useState(null)

  if (active && active !== last) setLast(active)

  const index = FRAMES.findIndex((frame) => frame.id === last)
  const frame = FRAMES[index]

  return (
    // Turned to read bottom-up inside the left gutter so it never overprints the content column;
    // difference blending keeps it legible on both ink and the paper section.
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-8 left-9 z-sticky hidden origin-bottom-left -rotate-90 whitespace-nowrap mix-blend-difference lg:block"
    >
      <AnimatePresence>
        {active && frame && (
          <motion.p
            key="frame-counter"
            className="mono-caps flex items-center gap-2 text-bone/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={reduced ? REDUCED_TRANSITION : { duration: DUR.ui, ease: EASE.expo }}
          >
            <RollNumber value={String(index + 1).padStart(2, '0')} className="text-bone" />
            <span>/ {TOTAL}</span>
            <span>—</span>
            <RollNumber value={frame.label.toUpperCase()} />
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
