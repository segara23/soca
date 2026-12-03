import { site } from '../../data/site.js'
import { accordionTriggerProps, useSingleOpen } from '../../lib/accordion.js'
import { cn } from '../../lib/cn.js'
import { AccordionPanel } from '../ui/Accordion.jsx'
import { Container, Grid } from '../ui/Container.jsx'
import { FadeUp, Stagger, StaggerItem } from '../ui/FadeUp.jsx'
import { Plus } from '../ui/Icons.jsx'
import { SectionHeader } from '../ui/SectionHeader.jsx'
import { TextLink } from '../ui/TextLink.jsx'

export default function Faq() {
  const { eyebrow, title, emphasis, note, noteCta, items } = site.faq
  const [openId, toggle] = useSingleOpen()

  return (
    <section id="faq" aria-labelledby="faq-title" className="py-section">
      <Container>
        <Grid className="gap-y-vgap">
          <div className="col-span-full lg:sticky lg:top-[14vh] lg:col-span-4 lg:self-start">
            <SectionHeader eyebrow={eyebrow} title={title} emphasis={emphasis} titleId="faq-title" />
            <FadeUp delay={0.2} className="mt-8">
              <p className="text-body text-mute">{note}</p>
              <TextLink href={noteCta.href}>{noteCta.label}</TextLink>
            </FadeUp>
          </div>

          <Stagger stagger={0.05} className="col-span-full lg:col-span-7 lg:col-start-6">
            {items.map((item, index) => {
              const open = openId === item.id
              return (
                <StaggerItem
                  key={item.id}
                  y={16}
                  className={cn('border-t border-line', index === items.length - 1 && 'border-b')}
                >
                  <h3>
                    <button
                      type="button"
                      data-testid="faq-row"
                      onClick={() => toggle(item.id)}
                      {...accordionTriggerProps(item.id, open)}
                      className="group flex min-h-11 w-full items-center justify-between gap-6 py-5 text-left text-[1.25rem] font-medium leading-snug text-bone"
                    >
                      <span>{item.q}</span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'flex size-11 shrink-0 items-center justify-center rounded-pill border border-line text-bone transition-transform duration-short ease-expo pointer-fine:group-hover:border-brass',
                          open && 'rotate-45',
                        )}
                      >
                        <Plus />
                      </span>
                    </button>
                  </h3>
                  <AccordionPanel id={item.id} open={open}>
                    <p className="max-w-[60ch] pb-6 pr-14 text-body text-mute">{item.a}</p>
                  </AccordionPanel>
                </StaggerItem>
              )
            })}
          </Stagger>
        </Grid>
      </Container>
    </section>
  )
}
