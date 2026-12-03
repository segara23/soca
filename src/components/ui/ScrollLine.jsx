import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { cn } from '../../lib/cn.js'
import { useReduced } from '../../lib/hooks.js'

/**
 * 1px hairline that draws itself (scaleX from the left, or scaleY from the top) as scroll progress
 * moves through `range`. Progress is measured on `target` (a ref) or on the line itself.
 * Reduced motion: static, fully drawn.
 */
export function ScrollLine({
  axis = 'x',
  target,
  offset = ['start end', 'end start'],
  range = [0, 1],
  className = 'bg-line',
  ...rest
}) {
  const ownRef = useRef(null)
  const reduced = useReduced()
  const { scrollYProgress } = useScroll({ target: target ?? ownRef, offset })
  const scale = useTransform(scrollYProgress, range, [0, 1])
  const style = reduced ? undefined : axis === 'x' ? { scaleX: scale } : { scaleY: scale }

  return (
    <motion.span
      ref={ownRef}
      aria-hidden="true"
      className={cn('block', axis === 'x' ? 'h-px w-full origin-left' : 'h-full w-px origin-top', className)}
      style={style}
      {...rest}
    />
  )
}
