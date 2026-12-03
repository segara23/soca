import { motion, useScroll, useTransform } from 'motion/react'
import { Fragment, useRef } from 'react'
import { cn } from '../../lib/cn.js'
import { useReduced } from '../../lib/hooks.js'
import { splitWords } from '../../lib/text.js'

function Word({ progress, from, to, children }) {
  const opacity = useTransform(progress, [from, to], [0.18, 1])
  return <motion.span style={{ opacity }}>{children}</motion.span>
}

function Content({ unit, emphasisClassName }) {
  if (!unit.em) return unit.text
  return (
    <>
      <em className={cn('italic', emphasisClassName)}>{unit.text}</em>
      {unit.tail}
    </>
  )
}

/**
 * Paragraph whose words light up (opacity .18 → 1) one by one as scroll progress moves through `range`.
 * Progress is measured on `target` (a ref, e.g. the section) or on the paragraph itself.
 * Reduced motion: plain text at full opacity.
 */
export function ScrollWords({
  as = 'p',
  text,
  emphasis,
  emphasisClassName,
  target,
  offset = ['start end', 'end start'],
  range = [0.1, 0.65],
  className,
  ...rest
}) {
  const ownRef = useRef(null)
  const reduced = useReduced()
  const { scrollYProgress } = useScroll({ target: target ?? ownRef, offset })
  const Tag = as
  const units = splitWords(text, emphasis)
  const [start, end] = range
  const slice = (end - start) / units.length
  // Each word fades over ~3 word-slots so neighbouring words overlap smoothly.
  const fadeSpan = Math.min(slice * 3, end - start)

  return (
    <Tag ref={ownRef} className={className} {...rest}>
      {units.map((unit, index) => {
        const from = Math.min(start + slice * index, end - fadeSpan)
        return (
          <Fragment key={index}>
            {reduced ? (
              <Content unit={unit} emphasisClassName={emphasisClassName} />
            ) : (
              <Word progress={scrollYProgress} from={from} to={from + fadeSpan}>
                <Content unit={unit} emphasisClassName={emphasisClassName} />
              </Word>
            )}
            {index < units.length - 1 && ' '}
          </Fragment>
        )
      })}
    </Tag>
  )
}
