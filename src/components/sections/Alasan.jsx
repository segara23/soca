import { site } from '../../data/site.js'
import { cn } from '../../lib/cn.js'
import { Container } from '../ui/Container.jsx'
import { Stagger, StaggerItem } from '../ui/FadeUp.jsx'
import { SectionHeader } from '../ui/SectionHeader.jsx'

const SPAN = {
  a: 'col-span-full md:col-span-6 lg:col-span-7',
  b: 'col-span-full md:col-span-6 lg:col-span-5',
  c: 'col-span-full md:col-span-3 lg:col-span-4',
  d: 'col-span-full md:col-span-3 lg:col-span-4',
  e: 'col-span-full md:col-span-6 lg:col-span-4',
}

export default function Alasan() {
  const { eyebrow, title, emphasis, mark, items } = site.reasons

  return (
    <section id="alasan" aria-labelledby="alasan-title" className="py-section">
      <Container>
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          emphasis={emphasis}
          titleId="alasan-title"
          className="mb-vgap"
        />

        <Stagger className="page-grid gap-y-4 md:gap-y-6" stagger={0.08}>
          {items.map((item) => {
            const featured = item.size === 'lg'
            return (
              <StaggerItem
                key={item.id}
                y={32}
                className={cn(
                  'group rounded-card border border-line bg-surface p-1.5 transition-colors duration-short ease-soft pointer-fine:hover:border-line-strong',
                  SPAN[item.id],
                )}
              >
                <div
                  className={cn(
                    'relative flex h-full flex-col justify-end overflow-hidden rounded-card-inner bg-raised p-8 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.06)] transition-transform duration-short ease-soft pointer-fine:group-hover:-translate-y-1',
                    featured ? 'min-h-64 md:min-h-72 lg:min-h-88' : 'min-h-44 md:min-h-56',
                  )}
                >
                  {featured && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-4 -top-2 select-none pr-6 pb-[0.15em] font-display text-display italic font-light leading-none text-bone/8"
                    >
                      {mark}
                    </span>
                  )}
                  <h3 className="relative font-display text-h3 font-light text-bone">{item.title}</h3>
                  <p className="relative mt-3 max-w-[44ch] text-body text-mute">{item.body}</p>
                </div>
              </StaggerItem>
            )
          })}
        </Stagger>
      </Container>
    </section>
  )
}
