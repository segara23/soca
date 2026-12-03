import { motion, stagger, useAnimate, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef } from 'react'
import { site } from '../../data/site.js'
import { cn } from '../../lib/cn.js'
import { MQ, useIsDesktop, useReduced } from '../../lib/hooks.js'
import { DUR, EASE, STAGGER } from '../../lib/motion.js'
import { anchorProps } from '../../lib/scroll.js'
import { useIntro } from '../../lib/useIntro.js'
import { splitWords } from '../../lib/text.js'
import { Button } from '../ui/Button.jsx'
import { Viewfinder } from '../ui/Viewfinder.jsx'

const hero = site.hero
const { desktop, mobile } = hero.image
// Non-breaking space before each middle dot so a wrapped line never starts with a stray bullet.
const EYEBROW = hero.eyebrow.replaceAll(' · ', ' · ')

// Start times in seconds from page load (spec D timeline). The shutter blades open at 0.5s.
const TIMELINE = {
  intro: { image: 0.5, letters: 1.1, fade: 1.6 },
  returning: { image: 0, letters: 0.1, fade: 0.5 },
}
const FADE_DURATION = 0.7
const FADE_Y = 16
const SETTLE = { duration: DUR.reduced, ease: EASE.soft }

// Padding gives Fraunces' side bearings and descenders room inside the clip box;
// the matching negative margins keep the letters' metrics unchanged.
const LETTER_MASK =
  'inline-block whitespace-nowrap overflow-clip px-[0.04em] -mx-[0.04em] pt-[0.08em] -mt-[0.08em] pb-[0.12em] -mb-[0.12em]'

const SEL = {
  image: '[data-hero="image"]',
  letter: '[data-hero="letter"]',
  fade: '[data-hero="fade"]',
  frame: '[data-hero="frame"]',
}

function Tagline() {
  return splitWords(hero.tagline, hero.taglineEmphasis).map((unit, index) => (
    <span key={index}>
      {index > 0 && ' '}
      {unit.em ? (
        <>
          <em className="text-brass italic">{unit.text}</em>
          {unit.tail}
        </>
      ) : (
        unit.text
      )}
    </span>
  ))
}

export default function Hero() {
  const { playIntro, returning, introDone } = useIntro()
  const reduced = useReduced()
  const isDesktop = useIsDesktop()
  const [scope, animate] = useAnimate()
  const timeline = useRef(null)

  // Under reduced motion the provider sets neither flag, so everything renders in its final state.
  const choreographed = playIntro || returning
  const letterInitial = choreographed ? { y: '110%' } : false
  const fadeInitial = choreographed ? { opacity: 0, y: FADE_Y } : false
  const frameInitial = choreographed ? { opacity: 0 } : false

  useEffect(() => {
    if (!choreographed) return undefined
    const t = playIntro ? TIMELINE.intro : TIMELINE.returning
    const controls = animate([
      [SEL.image, { scale: 1 }, { duration: DUR.imageInner, ease: EASE.expo, at: t.image }],
      [SEL.letter, { y: '0%' }, { duration: DUR.text, ease: EASE.expo, delay: stagger(STAGGER.words), at: t.letters }],
      [SEL.fade, { opacity: 1, y: 0 }, { duration: FADE_DURATION, ease: EASE.expo, delay: stagger(STAGGER.words), at: t.fade }],
      [SEL.frame, { opacity: 1 }, { duration: FADE_DURATION, ease: EASE.soft, at: t.fade }],
    ])
    timeline.current = controls
    return () => controls.stop()
  }, [animate, choreographed, playIntro])

  // The intro finishes early when the visitor skips it: jump to the final state within 200ms.
  // On a natural finish every value is already final, so this is invisible.
  useEffect(() => {
    if (!playIntro || !introDone) return
    timeline.current?.stop()
    animate([
      [SEL.image, { scale: 1 }, { ...SETTLE, at: 0 }],
      [SEL.letter, { y: '0%' }, { ...SETTLE, at: 0 }],
      [SEL.fade, { opacity: 1, y: 0 }, { ...SETTLE, at: 0 }],
      [SEL.frame, { opacity: 1 }, { ...SETTLE, at: 0 }],
    ])
  }, [animate, playIntro, introDone])

  const { scrollYProgress } = useScroll({ target: scope, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.06])
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%'])
  const asideOpacity = useTransform(scrollYProgress, [0.35, 0.8], [1, 0])
  const parallax = !reduced
  const desktopFx = parallax && isDesktop
  const secondaryId = hero.secondary.href.replace(/^#/, '')
  const photo = isDesktop ? desktop : mobile

  return (
    <section
      id="beranda"
      ref={scope}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-clip bg-ink"
    >
      <div className="absolute inset-0 -z-10 overflow-clip">
        <motion.div
          className="absolute inset-0"
          style={parallax ? { y: imageY, scale: imageScale } : undefined}
        >
          <motion.div data-hero="image" className="absolute inset-0" initial={choreographed ? { scale: 1.15 } : false}>
            <picture>
              <source media={MQ.desktop} srcSet={desktop.src} width={desktop.width} height={desktop.height} />
              <img
                src={mobile.src}
                width={mobile.width}
                height={mobile.height}
                alt={photo.alt}
                loading="eager"
                fetchPriority="high"
                className={cn(
                  'size-full object-cover object-(--pos-m) lg:object-(--pos-d)',
                  hero.image.mobileMono
                    ? 'grayscale contrast-105 lg:grayscale-0 lg:saturate-90 lg:contrast-103 lg:brightness-96'
                    : 'img-grade',
                )}
                style={{ '--pos-m': hero.image.posMobile, '--pos-d': hero.image.posDesktop }}
              />
            </picture>
          </motion.div>
        </motion.div>
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-2/5 bg-linear-to-b from-ink/55 to-transparent lg:hidden" />
        <div aria-hidden="true" className="absolute inset-0 scrim-bottom" />
      </div>

      {/* On mobile the full-width nav bar covers the top corners, so the frame starts below it. */}
      <motion.span
        aria-hidden="true"
        data-hero="frame"
        initial={frameInitial}
        className="pointer-events-none absolute inset-x-0 top-16 bottom-0 lg:top-0"
      >
        <Viewfinder />
      </motion.span>

      <div className="page-container relative flex flex-1 flex-col pt-28 pb-[max(1.75rem,env(safe-area-inset-bottom))] lg:pt-36 lg:pb-0">
        {/* On phones the portrait's eyes sit in the upper third: the eyebrow stays on top and the tagline drops to just above the wordmark. */}
        <div className="page-grid flex-1 content-between gap-y-5 max-[359px]:content-end lg:flex-none lg:content-start">
          <motion.p
            data-hero="fade"
            initial={fadeInitial}
            className="col-span-4 flex items-center max-[359px]:hidden gap-3 mono-caps text-bone/75 md:col-span-6 lg:col-span-5"
          >
            <span aria-hidden="true" className="hidden h-px w-8 shrink-0 bg-bone/40 md:block" />
            <span>{EYEBROW}</span>
          </motion.p>
          <motion.p
            data-hero="fade"
            initial={fadeInitial}
            className="col-span-4 max-w-[14ch] font-display text-[2.25rem] max-[359px]:text-[1.875rem] leading-[1.02] tracking-[-0.02em] font-light text-balance text-bone md:col-span-4 md:max-w-[18ch] lg:col-span-5 lg:col-start-8 lg:text-h3"
          >
            <Tagline />
          </motion.p>
        </div>

        <div className="page-grid mt-auto items-end gap-y-7 pt-8 lg:pt-16">
          <motion.div
            className="@container col-span-4 md:col-span-6 lg:col-span-8"
            style={{ y: desktopFx ? titleY : 0 }}
          >
            {/* Font size is capped by the column width (cqi) so "SOCA" can never reach the text column or overflow at 320px. */}
            <h1
              id="hero-title"
              className="flex flex-wrap items-baseline gap-x-[0.1em] font-display text-hero font-light text-bone lg:-mb-[0.08em]"
              style={{ fontSize: 'min(var(--text-hero), 32cqi)' }}
            >
              <span className="sr-only">{`${hero.title} ${hero.subtitle}`}</span>
              <span aria-hidden="true" className="flex">
                {[...hero.title].map((char, index) => (
                  <span key={index} className={LETTER_MASK}>
                    <motion.span data-hero="letter" className="inline-block" initial={letterInitial}>
                      {char}
                    </motion.span>
                  </span>
                ))}
              </span>
              <motion.span
                aria-hidden="true"
                data-hero="fade"
                initial={fadeInitial}
                className="mono-caps text-bone/80 lg:relative lg:-top-8"
                style={{ letterSpacing: '0.4em' }}
              >
                {hero.subtitle}
              </motion.span>
            </h1>
          </motion.div>

          <motion.div
            className="col-span-4 flex flex-col gap-6 md:col-span-4 lg:col-span-4 lg:col-start-9 lg:gap-8 lg:pb-12"
            style={{ opacity: desktopFx ? asideOpacity : 1 }}
          >
            <motion.p data-hero="fade" initial={fadeInitial} className="max-w-[44ch] text-body text-bone/85 max-[359px]:text-small">
              {hero.body}
            </motion.p>
            <motion.div data-hero="fade" initial={fadeInitial} className="flex flex-wrap gap-2">
              <Button href={hero.primary.href} className="max-[359px]:w-full max-[359px]:justify-between">
                {hero.primary.label}
              </Button>
              <Button variant="secondary" {...anchorProps(secondaryId)} className="max-[359px]:w-full">
                {hero.secondary.label}
              </Button>
            </motion.div>
            <motion.p
              aria-hidden="true"
              data-hero="fade"
              initial={fadeInitial}
              className="flex items-center gap-3 overflow-hidden whitespace-nowrap mono-caps text-bone/65 lg:border-t lg:border-line lg:pt-4"
            >
              <motion.span
                className="block size-1.5 shrink-0 rounded-pill bg-rec"
                animate={reduced ? undefined : { opacity: [1, 0.3, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: EASE.island }}
              />
              <span>{hero.rec}</span>
              <span className="truncate">{hero.exif}</span>
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
