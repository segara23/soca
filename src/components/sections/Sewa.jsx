import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { useRef, useState } from 'react'
import { site } from '../../data/site.js'
import { useReduced } from '../../lib/hooks.js'
import { Button } from '../ui/Button.jsx'
import { Eyebrow } from '../ui/Eyebrow.jsx'
import { FadeUp, Stagger, StaggerItem } from '../ui/FadeUp.jsx'
import { ImageFrame } from '../ui/ImageFrame.jsx'
import { WordReveal } from '../ui/WordReveal.jsx'

const { rental } = site

// Content is invisible until the paper covers the section top, so paper-ink text never sits on ink.
const CONTENT_FROM = 0.94

export default function Sewa() {
  const sectionRef = useRef(null)
  const reduced = useReduced()
  const [covered, setCovered] = useState(false)
  const { scrollYProgress: paper } = useScroll({ target: sectionRef, offset: ['start end', 'start 55%'] })

  const scaleY = useTransform(paper, [0, 1], [0, 1])
  const opacity = useTransform(paper, [CONTENT_FROM, 1], [0, 1])
  const y = useTransform(paper, [CONTENT_FROM, 1], [24, 0])

  useMotionValueEvent(paper, 'change', (value) => setCovered(value >= CONTENT_FROM))

  const play = reduced ? true : covered
  const scrollLinked = reduced ? undefined : { opacity, y }

  return (
    <section
      ref={sectionRef}
      id="sewa"
      aria-labelledby="sewa-title"
      className={`tone-paper relative isolate py-section ${reduced ? 'bg-paper' : ''}`}
    >
      {!reduced && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 -z-10 origin-bottom bg-paper"
          style={{ scaleY }}
        />
      )}

      <motion.div className="page-container" style={scrollLinked}>
        <div className="page-grid gap-y-10">
          <div className="col-span-full flex flex-col items-start gap-6 md:gap-8 lg:col-[1/7] lg:row-start-1">
            <FadeUp y={12} play={play}>
              <Eyebrow tone="paper">{rental.eyebrow}</Eyebrow>
            </FadeUp>
            <WordReveal
              id="sewa-title"
              text={rental.title}
              emphasis={rental.emphasis}
              emphasisClassName="text-paper-ink"
              play={play}
              className="font-display text-h2 font-light text-paper-ink"
            />
            <FadeUp as="p" delay={0.15} play={play} className="max-w-[62ch] text-body text-paper-mute">
              {rental.body}
            </FadeUp>

            <table className="mt-4 hidden w-full border-collapse text-left md:table">
              <caption className="sr-only">{rental.title}</caption>
              <thead>
                <tr className="border-b border-paper-ink">
                  <th scope="col" className="mono-caps py-3 pr-6 font-normal text-paper-mute">
                    {rental.columns.category}
                  </th>
                  <th scope="col" className="mono-caps py-3 pr-6 font-normal text-paper-mute">
                    {rental.columns.detail}
                  </th>
                  <th scope="col" className="mono-caps py-3 text-right font-normal text-paper-mute">
                    {rental.columns.status}
                  </th>
                </tr>
              </thead>
              <Stagger as="tbody" stagger={0.05} play={play}>
                {rental.rows.map((row) => (
                  <StaggerItem as="tr" y={16} key={row.category} className="border-b border-paper-line">
                    <th scope="row" className="pt-5 pb-6 pr-6 align-top font-display text-h3 font-light text-paper-ink lg:text-[clamp(1.5rem,2vw,2rem)]">
                      {row.category}
                    </th>
                    <td className="pt-6 pb-6 pr-6 align-top text-body text-paper-ink">{row.detail}</td>
                    <td className="mono-caps whitespace-nowrap pt-7 pb-6 text-right align-top text-paper-mute">
                      {row.status}
                    </td>
                  </StaggerItem>
                ))}
              </Stagger>
            </table>

            <Stagger as="ul" stagger={0.05} play={play} className="mt-2 w-full border-t border-paper-ink md:hidden">
              {rental.rows.map((row) => (
                <StaggerItem as="li" y={16} key={row.category} className="border-b border-paper-line py-5">
                  <p className="text-body font-semibold text-paper-ink">{row.category}</p>
                  <p className="mt-1 text-body text-paper-ink">{row.detail}</p>
                  <p className="mono-caps mt-2 text-paper-mute">{row.status}</p>
                </StaggerItem>
              ))}
            </Stagger>

            <Stagger as="ol" stagger={0.06} play={play} className="mt-4 grid w-full gap-0 md:grid-cols-3 md:gap-6">
              {rental.steps.map((step) => (
                <StaggerItem
                  as="li"
                  y={16}
                  key={step.number}
                  className="mono-caps flex gap-3 border-t border-paper-line py-4 text-paper-ink md:flex-col md:gap-2"
                >
                  <span className="text-paper-mute">{step.number}</span>
                  <span>{step.label}</span>
                </StaggerItem>
              ))}
            </Stagger>

            <FadeUp as="p" play={play} className="text-small text-paper-mute">
              {rental.note}
            </FadeUp>

            <FadeUp play={play}>
              <Button variant="paper" href={rental.cta.href}>
                {rental.cta.label}
              </Button>
            </FadeUp>
          </div>

          <ImageFrame
            photo={rental.photo}
            ratio={rental.ratio}
            pos={rental.pos}
            play={play}
            sizes="(min-width: 1024px) 40vw, 92vw"
            caption={rental.caption}
            captionClassName="text-paper-mute"
            className="order-first col-span-full lg:order-none lg:col-[8/13] lg:sticky lg:top-[14vh] lg:row-start-1 lg:self-start"
          />
        </div>
      </motion.div>
    </section>
  )
}
