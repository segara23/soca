import { useRef } from 'react'
import { site } from '../../data/site.js'
import { Button } from '../ui/Button.jsx'
import { Container } from '../ui/Container.jsx'
import { FadeUp, Stagger, StaggerItem } from '../ui/FadeUp.jsx'
import { ScrollLine } from '../ui/ScrollLine.jsx'
import { SectionHeader } from '../ui/SectionHeader.jsx'

const NUMERAL_STYLE = { WebkitTextStroke: '1px var(--color-brass)', color: 'transparent' }
const LINE_RANGE = [0.15, 0.6]

export default function Proses() {
  const { eyebrow, title, emphasis, steps, cta } = site.process
  const sectionRef = useRef(null)

  return (
    <section id="proses" ref={sectionRef} aria-labelledby="proses-title" className="py-section">
      <Container>
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          emphasis={emphasis}
          titleId="proses-title"
          className="mb-vgap lg:max-w-[66%]"
        />

        <div className="relative">
          <div className="absolute inset-x-0 top-0 hidden lg:block">
            <ScrollLine axis="x" target={sectionRef} range={LINE_RANGE} className="bg-line-strong" />
          </div>
          <div className="absolute inset-y-0 left-0 lg:hidden">
            <ScrollLine axis="y" target={sectionRef} range={LINE_RANGE} className="bg-line-strong" />
          </div>

          <Stagger
            as="ol"
            stagger={0.1}
            className="grid list-none grid-cols-1 gap-12 pl-8 md:pl-12 lg:grid-cols-4 lg:gap-8 lg:pl-0 lg:pt-12"
          >
            {steps.map((step) => (
              <StaggerItem as="li" key={step.number} y={40}>
                <span
                  aria-hidden="true"
                  style={NUMERAL_STYLE}
                  className="block font-display text-[4.5rem] font-light leading-none lg:text-[clamp(5rem,10vw,9rem)]"
                >
                  {step.number}
                </span>
                <h3 className="mt-6 font-display text-h3 font-light text-bone">
                  <span className="sr-only">{step.number}. </span>
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[36ch] text-body text-mute">{step.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <FadeUp className="mt-vgap">
          <Button href={cta.href}>{cta.label}</Button>
        </FadeUp>
      </Container>
    </section>
  )
}
