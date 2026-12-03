import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { site, waLink } from '../../data/site.js'
import { cn } from '../../lib/cn.js'
import { useReduced } from '../../lib/hooks.js'
import { Button } from '../ui/Button.jsx'
import { Eyebrow } from '../ui/Eyebrow.jsx'
import { FadeUp } from '../ui/FadeUp.jsx'
import { WordReveal } from '../ui/WordReveal.jsx'

const { cta, contact } = site

const LINK =
  'inline-flex min-h-11 items-center underline decoration-line-strong underline-offset-4 [overflow-wrap:anywhere] transition-opacity duration-tap ease-soft active:opacity-75 pointer-fine:hover:decoration-brass'

function Detail({ label, wide = false, children }) {
  return (
    <div className={cn('min-w-0 border-t border-line pt-4', wide && 'col-span-2 sm:col-span-1')}>
      <dt className="mono-caps text-mute">{label}</dt>
      <dd className="mt-2 text-body text-bone">{children}</dd>
    </div>
  )
}

export default function Kontak() {
  const sectionRef = useRef(null)
  const reduced = useReduced()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'center center'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1])

  return (
    <section
      id="kontak"
      ref={sectionRef}
      aria-labelledby="kontak-title"
      className="relative isolate flex min-h-[90svh] items-center overflow-clip bg-ink py-section"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <motion.img
          src={cta.photo.src}
          alt=""
          width={cta.photo.width}
          height={cta.photo.height}
          loading="lazy"
          decoding="async"
          className="img-grade h-full w-full object-cover"
          style={{ objectPosition: cta.pos, scale: reduced ? 1 : scale }}
        />
        <div className="absolute inset-0 bg-ink/55" />
        <div className="scrim-bottom absolute inset-0" />
      </div>

      <div className="page-container w-full">
        <FadeUp>
          <Eyebrow>{cta.eyebrow}</Eyebrow>
        </FadeUp>

        <WordReveal
          as="h2"
          text={cta.title}
          emphasis={cta.emphasis}
          id="kontak-title"
          className="mt-8 font-display text-display font-light text-bone lg:max-w-[83.333%]"
        />

        <FadeUp delay={0.1} className="mt-8 max-w-[34rem]">
          <p className="text-body text-bone/80">{cta.body}</p>
        </FadeUp>

        <FadeUp delay={0.15} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Button href={cta.primary.href} className="w-full justify-between sm:w-auto sm:justify-center">
            {cta.primary.label}
          </Button>
          <Button variant="secondary" href={cta.secondary.href} className="w-full sm:w-auto">
            {cta.secondary.label}
          </Button>
        </FadeUp>

        <FadeUp delay={0.2} className="mt-16 lg:mt-24">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
            <Detail label={cta.labels.whatsapp} wide>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className={LINK}>
                {contact.whatsappDisplay}
              </a>
            </Detail>
            <Detail label={cta.labels.instagram} wide>
              <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" className={LINK}>
                {contact.instagramDisplay}
              </a>
            </Detail>
            <Detail label={cta.labels.address}>
              <address className="not-italic">{contact.address}</address>
            </Detail>
            <Detail label={cta.labels.hours}>
              <ul className="space-y-1">
                {contact.hours.map((row) => (
                  <li key={row.days}>
                    {row.days}
                    <span className="block text-mute">{row.time}</span>
                  </li>
                ))}
              </ul>
            </Detail>
          </dl>
        </FadeUp>
      </div>
    </section>
  )
}
