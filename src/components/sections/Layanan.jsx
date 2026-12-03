import { useEffect, useRef, useState } from 'react'
import { site } from '../../data/site.js'
import { accordionTriggerProps, useSingleOpen } from '../../lib/accordion.js'
import { cn } from '../../lib/cn.js'
import { useIsDesktop } from '../../lib/hooks.js'
import { AccordionPanel } from '../ui/Accordion.jsx'
import { Container, Grid } from '../ui/Container.jsx'
import { FadeUp } from '../ui/FadeUp.jsx'
import { ArrowRight, ArrowUpRight } from '../ui/Icons.jsx'
import { ImageFrame } from '../ui/ImageFrame.jsx'
import { SectionHeader } from '../ui/SectionHeader.jsx'
import { TextLink } from '../ui/TextLink.jsx'
import { ServicePreview } from './layanan/ServicePreview.jsx'

const SCROLL_SETTLE_MS = 120

function ServiceRow({ item, open, active, onToggle, onHover, askLabel }) {
  const { id, number, title, tag, description, bullets, photo, pos, imgClassName, waHref } = item

  return (
    <FadeUp as="li" data-service-id={id} className="relative border-t border-line">
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -top-px left-0 hidden h-px w-full origin-left bg-line-strong transition-transform duration-short ease-soft lg:block',
          active ? 'scale-x-100' : 'scale-x-0',
        )}
      />
      <button
        type="button"
        data-testid="service-row"
        {...accordionTriggerProps(id, open)}
        onClick={onToggle}
        onPointerEnter={(event) => event.pointerType === 'mouse' && onHover(id)}
        onPointerLeave={() => onHover(null, id)}
        onFocus={(event) => event.currentTarget.matches(':focus-visible') && onHover(id)}
        onBlur={() => onHover(null, id)}
        className="group/row grid min-h-[72px] w-full grid-cols-[2.25rem_minmax(0,1fr)_2.75rem] items-center gap-x-3 py-6 text-left transition-opacity duration-tap ease-soft active:opacity-75 md:grid-cols-[3rem_minmax(0,1fr)_2.75rem] md:gap-x-4 lg:py-7"
      >
        <span className={cn('mono-caps transition-colors duration-short ease-soft', active ? 'text-brass' : 'text-mute')}>
          {number}
        </span>
        <span
          className={cn(
            'block transition-transform duration-short ease-soft',
            active && 'lg:translate-x-3',
          )}
        >
          <span className="block font-display text-index font-light text-bone [text-wrap:balance] lg:text-[clamp(2rem,3.7vw,4rem)]">
            {title}
          </span>
          <span className="mono-caps mt-2 hidden whitespace-nowrap text-mute md:block">{tag}</span>
        </span>
        <span
          aria-hidden="true"
          className={cn(
            'flex size-11 items-center justify-center rounded-pill border transition duration-short ease-soft',
            open
              ? 'rotate-90 border-bone bg-bone text-ink'
              : cn('-rotate-45 border-line text-bone', active && 'lg:rotate-0 lg:border-bone lg:bg-bone lg:text-ink'),
          )}
        >
          <ArrowRight size={18} />
        </span>
      </button>
      <AccordionPanel id={id} open={open} innerClassName="pb-8 lg:pb-10 lg:pl-16">
        <ImageFrame
          photo={photo}
          ratio="4 / 5"
          pos={pos}
          reveal={false}
          imgClassName={imgClassName}
          brackets
          sizes="100vw"
          className="mb-6 lg:hidden"
        />
        <p className="max-w-[52ch] text-body text-mute">{description}</p>
        <ul className="mt-6 flex flex-col gap-3">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex items-center gap-3 text-small text-bone">
              <span aria-hidden="true" className="block size-1.5 shrink-0 bg-brass" />
              {bullet}
            </li>
          ))}
        </ul>
        <TextLink href={waHref} className="mt-4">
          {askLabel}
          <ArrowUpRight size={16} />
        </TextLink>
      </AccordionPanel>
    </FadeUp>
  )
}

export default function Layanan() {
  const { eyebrow, title, emphasis, intro, askLabel, total, items, more } = site.services
  const isDesktop = useIsDesktop()
  const [openId, toggle] = useSingleOpen()
  const [hoverId, setHoverId] = useState(null)
  const [scrollId, setScrollId] = useState(null)
  const listRef = useRef(null)

  useEffect(() => {
    if (!isDesktop || !listRef.current) return undefined
    let timer
    // Debounced so a fast scroll through the index settles on one row instead of restarting the wipe per row.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const id = entry.target.dataset.serviceId
          clearTimeout(timer)
          timer = setTimeout(() => setScrollId(id), SCROLL_SETTLE_MS)
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    listRef.current.querySelectorAll('[data-service-id]').forEach((row) => observer.observe(row))
    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [isDesktop])

  const handleHover = (id, leavingId) => {
    if (id) setHoverId(id)
    else setHoverId((current) => (current === leavingId ? null : current))
  }

  const activeId = hoverId ?? scrollId ?? items[0].id

  return (
    <section id="layanan" aria-labelledby="layanan-title" className="relative bg-ink py-section">
      <Container>
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          emphasis={emphasis}
          intro={intro}
          titleId="layanan-title"
          className="mb-vgap lg:max-w-[66%]"
        />
        <Grid>
          <div className="col-span-full lg:col-span-7">
            <ul ref={listRef} className="border-b border-line">
              {items.map((item) => (
                <ServiceRow
                  key={item.id}
                  item={item}
                  open={openId === item.id}
                  active={isDesktop && activeId === item.id}
                  onToggle={() => toggle(item.id)}
                  onHover={handleHover}
                  askLabel={askLabel}
                />
              ))}
            </ul>
            <FadeUp className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="mono-caps text-brass">{more.label} —</span>
              <span className="text-body text-mute">{more.text}</span>
              <TextLink href={more.cta.href}>{more.cta.label}</TextLink>
            </FadeUp>
          </div>
          <div className="col-span-4 col-start-9 hidden lg:block">
            <ServicePreview items={items} activeId={activeId} total={total} />
          </div>
        </Grid>
      </Container>
    </section>
  )
}
