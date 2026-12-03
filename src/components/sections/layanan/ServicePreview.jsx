import { motion } from 'motion/react'
import { useState } from 'react'
import { cn } from '../../../lib/cn.js'
import { useReduced } from '../../../lib/hooks.js'
import { DUR, EASE, REDUCED_TRANSITION } from '../../../lib/motion.js'
import { FadeUp } from '../../ui/FadeUp.jsx'
import { RollNumber } from '../../ui/RollNumber.jsx'
import { Viewfinder } from '../../ui/Viewfinder.jsx'

const WIPE = 0.8

function buildVariants(reduced) {
  if (reduced) {
    return {
      layer: {
        active: { opacity: 1, transition: REDUCED_TRANSITION },
        leaving: { opacity: 1, transition: { duration: 0 } },
        idle: { opacity: 0, transition: { duration: 0 } },
      },
    }
  }
  return {
    layer: {
      active: { y: '0%', transition: { duration: WIPE, ease: EASE.shutter } },
      leaving: { y: '0%', transition: { duration: 0 } },
      idle: { y: '100%', transition: { duration: 0 } },
    },
    // Counter-translation keeps the photo still while its window rises over the previous one.
    window: {
      active: { y: '0%', transition: { duration: WIPE, ease: EASE.shutter } },
      leaving: { y: '0%', transition: { duration: 0 } },
      idle: { y: '-100%', transition: { duration: 0 } },
    },
    image: {
      active: { scale: 1, transition: { duration: DUR.text, ease: EASE.expo } },
      leaving: { scale: 1, transition: { duration: 0 } },
      idle: { scale: 1.08, transition: { duration: 0 } },
    },
  }
}

function Layer({ item, state, variants }) {
  const z = state === 'active' ? 'z-[2]' : state === 'leaving' ? 'z-[1]' : 'z-0'
  return (
    <motion.span
      aria-hidden="true"
      className={`absolute inset-0 block overflow-hidden ${z}`}
      variants={variants.layer}
      initial={false}
      animate={state}
    >
      <motion.span className="block h-full w-full" variants={variants.window}>
        <motion.span className="block h-full w-full" variants={variants.image}>
          <img
            src={item.photo.src}
            alt=""
            width={item.photo.width}
            height={item.photo.height}
            sizes="(min-width: 64rem) 30vw, 0px"
            loading="lazy"
            decoding="async"
            className={cn('img-grade block h-full w-full object-cover', item.imgClassName)}
            style={{ objectPosition: item.pos }}
          />
        </motion.span>
      </motion.span>
    </motion.span>
  )
}

/**
 * Sticky 4:5 frame that stacks all service photos (all stay mounted, so a swap never shows an empty frame).
 * The incoming photo wipes up over the outgoing one, which stays fully visible underneath until covered.
 */
export function ServicePreview({ items, activeId, total }) {
  const reduced = useReduced()
  const [shown, setShown] = useState({ current: activeId, prev: null })
  if (shown.current !== activeId) setShown({ current: activeId, prev: shown.current })

  const variants = buildVariants(reduced)
  const index = Math.max(0, items.findIndex((item) => item.id === activeId))
  const active = items[index]

  return (
    <div className="sticky top-[14vh] z-sticky">
      <FadeUp delay={0.2}>
        <div
          className="relative overflow-hidden bg-raised shadow-float"
          style={{ aspectRatio: '4 / 5', maxHeight: '72svh', marginInline: 'auto' }}
        >
          {items.map((item) => (
            <Layer
              key={item.id}
              item={item}
              variants={variants}
              state={item.id === shown.current ? 'active' : item.id === shown.prev ? 'leaving' : 'idle'}
            />
          ))}
          <Viewfinder arm="20px" inset="0.75rem" className="z-[3] text-bone/60" />
        </div>
        <p aria-hidden="true" className="mono-caps mt-4 flex items-center gap-2 whitespace-nowrap text-mute">
          <RollNumber value={active.number} className="text-brass" />
          <span>/ {total} —</span>
          <RollNumber value={`${active.tag} · ${active.exif}`} />
        </p>
      </FadeUp>
    </div>
  )
}
