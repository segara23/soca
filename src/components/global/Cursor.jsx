import { motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'
import { site } from '../../data/site.js'
import { usePointerFine, useReduced } from '../../lib/hooks.js'
import { DUR, EASE } from '../../lib/motion.js'

const SPRING = { stiffness: 500, damping: 40 }
const REST_SCALE = 10 / 72
const HIDE_SELECTOR = 'a, button, [role="button"], summary, input, select, textarea, label'

function CursorRing() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, SPRING)
  const sy = useSpring(y, SPRING)
  const [mode, setMode] = useState('hidden')

  useEffect(() => {
    const resolve = (target) => {
      if (!(target instanceof Element)) return 'ring'
      if (target.closest('[data-cursor="lihat"]')) return 'lihat'
      if (target.closest(HIDE_SELECTOR)) return 'hidden'
      return 'ring'
    }
    const onMove = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }
    const onOver = (event) => setMode(resolve(event.target))
    const onLeave = (event) => {
      if (!event.relatedTarget) setMode('hidden')
    }
    const onFirstMove = (event) => {
      sx.jump(event.clientX)
      sy.jump(event.clientY)
      setMode(resolve(event.target))
    }

    document.addEventListener('pointermove', onFirstMove, { once: true })
    document.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.addEventListener('pointerout', onLeave, { passive: true })
    return () => {
      document.removeEventListener('pointermove', onFirstMove)
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('pointerout', onLeave)
    }
  }, [x, y, sx, sy])

  const transition = { duration: DUR.short, ease: EASE.soft }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-cursor mix-blend-difference"
      style={{ x: sx, y: sy }}
    >
      <motion.span
        className="absolute -top-[5px] -left-[5px] block size-[10px] rounded-pill border border-bone"
        initial={false}
        animate={{ opacity: mode === 'ring' ? 1 : 0, scale: mode === 'ring' ? 1 : 0.5 }}
        transition={transition}
      />
      <motion.span
        className="absolute -top-9 -left-9 grid size-[72px] place-items-center rounded-pill border border-bone"
        initial={false}
        animate={{ opacity: mode === 'lihat' ? 1 : 0, scale: mode === 'lihat' ? 1 : REST_SCALE }}
        transition={transition}
      >
        <span className="font-mono text-[10px] tracking-[0.12em] text-bone">{site.ui.cursorLabel}</span>
      </motion.span>
    </motion.div>
  )
}

export default function Cursor() {
  const fine = usePointerFine()
  const reduced = useReduced()
  if (!fine || reduced) return null
  return <CursorRing />
}
