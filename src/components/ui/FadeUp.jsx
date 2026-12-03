import { motion } from 'motion/react'
import { Children, createContext, useContext } from 'react'
import { useReduced } from '../../lib/hooks.js'
import { DUR, REDUCED_TRANSITION, STAGGER, VIEWPORT, fadeUpVariants, staggerStep } from '../../lib/motion.js'

const StaggerContext = createContext(false)

function triggerProps(play, viewport) {
  if (play === undefined) return { initial: 'hidden', whileInView: 'show', viewport }
  return { initial: 'hidden', animate: play ? 'show' : 'hidden' }
}

/**
 * Fades its content up (y 24 → 0, opacity 0 → 1) when it enters the viewport,
 * or when `play` becomes true if `play` is passed. Reduced motion: 200ms opacity only.
 */
export function FadeUp({
  as = 'div',
  y = 24,
  delay = 0,
  duration = DUR.text,
  play,
  viewport = VIEWPORT,
  children,
  ...rest
}) {
  const reduced = useReduced()
  const Tag = motion[as]
  return (
    <Tag variants={fadeUpVariants({ reduced, y, delay, duration })} {...triggerProps(play, viewport)} {...rest}>
      {children}
    </Tag>
  )
}

/**
 * Container that reveals its direct <StaggerItem> children one after another.
 * The step shrinks automatically so the whole group never takes longer than 0.48s to start.
 */
export function Stagger({
  as = 'div',
  stagger = STAGGER.rows,
  delay = 0,
  play,
  viewport = { ...VIEWPORT, amount: 0.1 },
  children,
  ...rest
}) {
  const reduced = useReduced()
  const Tag = motion[as]
  const step = reduced ? 0 : staggerStep(Children.count(children), stagger)
  const variants = {
    hidden: {},
    show: { transition: { staggerChildren: step, delayChildren: reduced ? 0 : delay } },
  }
  return (
    <StaggerContext value>
      <Tag variants={variants} {...triggerProps(play, viewport)} {...rest}>
        {children}
      </Tag>
    </StaggerContext>
  )
}

/** One item of a <Stagger>. Outside a Stagger it behaves like a standalone FadeUp. */
export function StaggerItem({ as = 'div', y = 24, duration = DUR.text, children, ...rest }) {
  const reduced = useReduced()
  const inStagger = useContext(StaggerContext)
  const Tag = motion[as]
  const variants = reduced
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: REDUCED_TRANSITION } }
    : fadeUpVariants({ y, duration })
  const trigger = inStagger ? {} : triggerProps(undefined, VIEWPORT)
  return (
    <Tag variants={variants} {...trigger} {...rest}>
      {children}
    </Tag>
  )
}
