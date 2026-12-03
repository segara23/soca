import { motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { site } from '../../../data/site.js'
import { useFocusTrap, useLockScroll, useReduced } from '../../../lib/hooks.js'
import { DUR, EASE, REDUCED_TRANSITION } from '../../../lib/motion.js'
import { ChevronLeft, ChevronRight, Close } from '../../ui/Icons.jsx'
import { RollNumber } from '../../ui/RollNumber.jsx'

const SWIPE_DISTANCE = 50

const controlClass =
  'grid size-12 shrink-0 place-items-center rounded-pill border border-line text-bone transition-[transform,background-color] duration-tap ease-soft active:scale-[.96] pointer-fine:hover:bg-bone pointer-fine:hover:text-ink'

export function Lightbox({ items, index, onIndexChange, onClose }) {
  const reduced = useReduced()
  const dialogRef = useRef(null)
  const swipeStart = useRef(null)
  const item = items[index]
  const total = items.length
  const counter = `${item.number} / ${String(total).padStart(2, '0')}`

  useLockScroll(true)
  useFocusTrap(dialogRef, true, onClose)

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'ArrowLeft') onIndexChange((index - 1 + total) % total)
      else if (event.key === 'ArrowRight') onIndexChange((index + 1) % total)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [index, total, onIndexChange])

  const step = (delta) => onIndexChange((index + delta + total) % total)

  const onPointerDown = (event) => {
    swipeStart.current = { x: event.clientX, y: event.clientY }
  }
  const onPointerUp = (event) => {
    const start = swipeStart.current
    swipeStart.current = null
    if (!start) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) >= SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1)
  }

  const fade = reduced ? REDUCED_TRANSITION : { duration: DUR.ui, ease: EASE.expo }

  return createPortal(
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Galeri karya"
      className="fixed inset-0 z-lightbox flex flex-col bg-ink text-bone"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: fade }}
      exit={{ opacity: 0, transition: { duration: reduced ? DUR.reduced : 0.25, ease: EASE.soft } }}
    >
      <div className="flex items-center justify-between px-gutter pt-5 pb-3">
        <p className="mono-caps text-bone" aria-live="polite">
          <RollNumber value={counter} />
        </p>
        <button type="button" onClick={onClose} aria-label={site.ui.close} className={controlClass}>
          <Close />
        </button>
      </div>

      <div
        className="flex min-h-0 flex-1 touch-pan-y items-center justify-center px-gutter"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          swipeStart.current = null
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}
      >
        <motion.img
          key={item.id}
          src={item.photo.src}
          alt={item.photo.alt}
          width={item.photo.width}
          height={item.photo.height}
          draggable={false}
          className="h-auto max-h-[calc(100svh-11rem)] w-auto max-w-full select-none object-contain"
          initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1, transition: fade }}
        />
      </div>

      <div className="flex items-center justify-between gap-4 px-gutter pt-3 pb-6">
        <button type="button" onClick={() => step(-1)} aria-label={site.ui.previous} className={controlClass}>
          <ChevronLeft />
        </button>
        <p className="mono-caps text-center text-mute">{item.caption}</p>
        <button type="button" onClick={() => step(1)} aria-label={site.ui.next} className={controlClass}>
          <ChevronRight />
        </button>
      </div>
    </motion.div>,
    document.body,
  )
}
