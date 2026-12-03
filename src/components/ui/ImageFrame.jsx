import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { cn } from '../../lib/cn.js'
import { useIsDesktop, useReduced } from '../../lib/hooks.js'
import { DUR, EASE, REDUCED_TRANSITION, VIEWPORT_IMAGE } from '../../lib/motion.js'
import { Viewfinder } from './Viewfinder.jsx'

// The parallax layer is 112% tall at top -6%, so ±5.36% of its own height = ±6% of the frame.
const PARALLAX_SHIFT = '5.36%'

function ParallaxLayer({ frameRef, children }) {
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${PARALLAX_SHIFT}`, PARALLAX_SHIFT])
  return (
    <motion.span className="absolute inset-x-0 -top-[6%] block h-[112%]" style={{ y }}>
      {children}
    </motion.span>
  )
}

/**
 * Photo in a fixed aspect-ratio frame (object-fit: cover, sharp corners) with the ImageMask reveal:
 * an ink curtain drops away toward the bottom (the edge that enters the viewport last) while the image settles from 1.15 to 1.
 * All wrappers are spans, so it is valid inside a <button> when `as="span"`.
 */
export function ImageFrame({
  photo,
  ratio,
  pos = '50% 50%',
  mono = false,
  reveal = true,
  parallax = false,
  brackets = false,
  hoverZoom = false,
  priority = false,
  caption,
  captionClassName,
  className,
  frameClassName,
  imgClassName,
  sizes,
  delay = 0,
  play,
  viewport = VIEWPORT_IMAGE,
  hairline = false,
  as = 'figure',
  children,
  ...rest
}) {
  const frameRef = useRef(null)
  const reduced = useReduced()
  const isDesktop = useIsDesktop()
  const Tag = as
  const parallaxOn = parallax && isDesktop && !reduced
  const animated = reveal && !priority
  const masked = animated && !reduced

  const trigger = !animated
    ? {}
    : play === undefined
      ? { initial: 'hidden', whileInView: 'show', viewport }
      : { initial: 'hidden', animate: play ? 'show' : 'hidden' }

  const frameVariants = reduced
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { ...REDUCED_TRANSITION, delay: Math.min(delay, 0.1) } } }
    : { hidden: {}, show: {} }
  const settleVariants = masked
    ? {
        hidden: { scale: 1.15 },
        show: { scale: 1, transition: { duration: DUR.imageInner, ease: EASE.expo, delay } },
      }
    : undefined
  const curtainVariants = {
    hidden: { scaleY: 1 },
    show: { scaleY: 0, transition: { duration: DUR.image, ease: EASE.shutter, delay } },
  }

  const image = (
    <motion.span className="block h-full w-full" variants={settleVariants}>
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
        className={cn(
          'block h-full w-full object-cover',
          mono ? 'img-mono' : 'img-grade',
          hoverZoom && 'transition-transform duration-image ease-soft pointer-fine:group-hover/frame:scale-[1.04]',
          imgClassName,
        )}
        style={{ objectPosition: pos }}
      />
    </motion.span>
  )

  const CaptionTag = as === 'figure' ? 'figcaption' : 'span'

  return (
    <Tag className={cn('group/frame block', className)} {...rest}>
      <motion.span
        ref={frameRef}
        className={cn('relative block overflow-hidden bg-raised', frameClassName)}
        style={{ aspectRatio: ratio ?? `${photo.width} / ${photo.height}` }}
        variants={frameVariants}
        {...trigger}
      >
        {parallaxOn ? (
          <ParallaxLayer frameRef={frameRef}>{image}</ParallaxLayer>
        ) : (
          <span className="absolute inset-0 block">{image}</span>
        )}
        {children}
        {brackets && (
          <Viewfinder
            arm="20px"
            inset="0.75rem"
            className="text-bone/60 transition-colors duration-short ease-soft pointer-fine:group-hover/frame:text-line-strong"
          />
        )}
        {masked && (
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 block origin-bottom bg-ink"
            variants={curtainVariants}
          />
        )}
        {/* Above the curtain so the frame edge is already drawn while the photo is still revealing. */}
        {hairline && (
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 block border border-bone/8" />
        )}
      </motion.span>
      {caption && (
        <CaptionTag className={cn('mt-3 block mono-caps text-mute', captionClassName)}>{caption}</CaptionTag>
      )}
    </Tag>
  )
}
