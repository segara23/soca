import { motion } from 'motion/react'
import { Fragment } from 'react'
import { cn } from '../../lib/cn.js'
import { useReduced } from '../../lib/hooks.js'
import { DUR, EASE, REDUCED_TRANSITION, STAGGER, VIEWPORT, staggerStep } from '../../lib/motion.js'
import { splitWords } from '../../lib/text.js'

// Padding gives descenders, accents and italic overhang room inside the clip box;
// the matching negative margins keep the line box unchanged.
const MASK = 'inline-block whitespace-nowrap overflow-clip pt-[0.08em] -mt-[0.08em] pb-[0.12em] -mb-[0.12em]'
const ITALIC_ROOM = 'pr-[0.08em] -mr-[0.08em]'

function triggerProps(play, viewport) {
  if (play === undefined) return { initial: 'hidden', whileInView: 'show', viewport }
  return { initial: 'hidden', animate: play ? 'show' : 'hidden' }
}

function Unit({ unit, emphasisClassName }) {
  if (!unit.em) return unit.text
  return (
    <>
      <em className={cn('italic', emphasisClassName)}>{unit.text}</em>
      {unit.tail}
    </>
  )
}

/**
 * Heading whose words (or letters) rise out of overflow-clip masks.
 * Screen readers get `text` through aria-label; the animated spans are aria-hidden.
 * Reduced motion: the whole element fades in over 200ms.
 */
export function WordReveal({
  as = 'h2',
  text,
  emphasis,
  emphasisClassName = 'text-brass',
  split = 'words',
  className,
  maskClassName,
  delay = 0,
  stagger,
  duration = DUR.text,
  play,
  viewport = VIEWPORT,
  ...rest
}) {
  const reduced = useReduced()
  const Tag = motion[as]
  const units = splitWords(text, split === 'chars' ? undefined : emphasis)
  const trigger = triggerProps(play, viewport)

  if (reduced) {
    return (
      <Tag
        className={className}
        variants={{
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { ...REDUCED_TRANSITION, delay: Math.min(delay, 0.1) } },
        }}
        {...trigger}
        {...rest}
      >
        {units.map((unit, index) => (
          <Fragment key={index}>
            <Unit unit={unit} emphasisClassName={emphasisClassName} />
            {index < units.length - 1 && ' '}
          </Fragment>
        ))}
      </Tag>
    )
  }

  const count = split === 'chars' ? units.reduce((sum, unit) => sum + [...unit.text].length, 0) : units.length
  const step = staggerStep(count, stagger ?? (split === 'chars' ? STAGGER.chars : STAGGER.words))
  const container = { hidden: {}, show: { transition: { staggerChildren: step, delayChildren: delay } } }
  const rise = {
    hidden: { y: '110%' },
    show: { y: '0%', transition: { duration, ease: EASE.expo } },
  }

  return (
    <Tag className={className} variants={container} {...trigger} {...rest}>
      {/* A text copy instead of aria-label: naming is prohibited on roles such as paragraph. */}
      <span className="sr-only">{text}</span>
      {units.map((unit, index) => (
        <Fragment key={index}>
          {split === 'chars' ? (
            <span aria-hidden="true" className="inline-block whitespace-nowrap">
              {[...unit.text].map((char, charIndex) => (
                <span key={charIndex} className={cn(MASK, maskClassName)}>
                  <motion.span className="inline-block" variants={rise}>
                    {char}
                  </motion.span>
                </span>
              ))}
            </span>
          ) : (
            <span aria-hidden="true" className={cn(MASK, unit.em && ITALIC_ROOM, maskClassName)}>
              <motion.span className="inline-block" variants={rise}>
                <Unit unit={unit} emphasisClassName={emphasisClassName} />
              </motion.span>
            </span>
          )}
          {index < units.length - 1 && ' '}
        </Fragment>
      ))}
    </Tag>
  )
}
