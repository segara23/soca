import { cn } from '../../lib/cn.js'
import { Eyebrow } from './Eyebrow.jsx'
import { FadeUp } from './FadeUp.jsx'
import { WordReveal } from './WordReveal.jsx'

/**
 * Eyebrow pill + H2 (one italic emphasis word: brass on dark, paper-ink on paper) + optional intro.
 * Pass `titleId` and use it as the section's aria-labelledby.
 */
export function SectionHeader({
  eyebrow,
  title,
  emphasis,
  intro,
  as = 'h2',
  tone = 'dark',
  titleId,
  play,
  className,
  titleClassName,
  introClassName,
}) {
  const onPaper = tone === 'paper'
  return (
    <div className={cn('flex flex-col items-start gap-6 md:gap-8', className)}>
      {eyebrow && (
        <FadeUp y={12} play={play}>
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        </FadeUp>
      )}
      <WordReveal
        as={as}
        id={titleId}
        play={play}
        text={title}
        emphasis={emphasis}
        emphasisClassName={onPaper ? 'text-paper-ink' : 'text-brass'}
        className={cn('font-display text-h2 font-light', onPaper ? 'text-paper-ink' : 'text-bone', titleClassName)}
      />
      {intro && (
        <FadeUp
          as="p"
          delay={0.15}
          play={play}
          className={cn('max-w-[62ch] text-body', onPaper ? 'text-paper-mute' : 'text-mute', introClassName)}
        >
          {intro}
        </FadeUp>
      )}
    </div>
  )
}
