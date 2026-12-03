import { AnimatePresence } from 'motion/react'
import { useCallback, useState } from 'react'
import { site } from '../../data/site.js'
import { STAGGER } from '../../lib/motion.js'
import { FadeUp } from '../ui/FadeUp.jsx'
import { ImageFrame } from '../ui/ImageFrame.jsx'
import { SectionHeader } from '../ui/SectionHeader.jsx'
import { TextLink } from '../ui/TextLink.jsx'
import { Lightbox } from './karya/Lightbox.jsx'

const { gallery } = site

// With grid-auto-flow: dense on mobile the single frames pair up in this order;
// every second one of a pair is the right-hand column and gets the 3rem drop.
const mobileRight = new Set(
  gallery.items
    .filter((item) => item.mobileSpan === 1)
    .filter((_, index) => index % 2 === 1)
    .map((item) => item.id),
)

// Parallax budget: a few hand-picked tall frames, so no more than about three move at once.
const PARALLAX = new Set(['01', '06', '10'])

function revealDelay(item) {
  const position = gallery.items.filter(
    (other) => other.desktop.row === item.desktop.row && other.desktop.colStart < item.desktop.colStart,
  ).length
  return position * STAGGER.cards
}

function GalleryItem({ item, onOpen }) {
  const { desktop } = item
  const right = mobileRight.has(item.id)

  return (
    <li
      className={`self-start lg:mt-(--offset) lg:[grid-column:var(--col-start)/var(--col-end)] lg:[grid-row:var(--row)] ${
        item.mobileSpan === 2 ? 'col-span-2' : 'col-span-1'
      } ${right ? 'mt-12' : ''}`}
      style={{
        '--col-start': desktop.colStart,
        '--col-end': desktop.colEnd,
        '--row': desktop.row,
        '--offset': desktop.offset,
      }}
    >
      <button
        type="button"
        data-testid="gallery-item"
        data-cursor="lihat"
        aria-haspopup="dialog"
        aria-label={`Buka foto ${item.caption}`}
        onClick={(event) => onOpen(item.id, event.currentTarget)}
        className="group block w-full cursor-pointer text-left active:opacity-90"
      >
        <ImageFrame
          as="span"
          photo={item.photo}
          ratio={item.ratio}
          pos={item.pos}
          mono={item.mono}
          hoverZoom
          parallax={PARALLAX.has(item.number)}
          hairline
          imgClassName={item.imgClassName}
          delay={revealDelay(item)}
          sizes={item.mobileSpan === 2 ? '(min-width: 1024px) 55vw, 92vw' : '(min-width: 1024px) 33vw, 46vw'}
          caption={
            <>
              <span className="lg:hidden">
                <span className="transition-colors duration-short ease-soft pointer-fine:group-hover/frame:text-brass">
                  {item.number}
                </span>
                {' — '}
                {item.category}
              </span>
              <span className="hidden lg:inline">
                <span className="transition-colors duration-short ease-soft pointer-fine:group-hover/frame:text-brass">
                  No. {item.number}
                </span>
                {' — '}
                {item.category}
              </span>
            </>
          }
        />
      </button>
    </li>
  )
}

export default function Karya() {
  const [openIndex, setOpenIndex] = useState(null)

  const open = useCallback((id) => {
    setOpenIndex(gallery.items.findIndex((item) => item.id === id))
  }, [])
  const close = useCallback(() => setOpenIndex(null), [])

  return (
    <section id="karya" aria-labelledby="karya-title" className="relative bg-ink py-section">
      <div className="page-container">
        <SectionHeader
          eyebrow={gallery.eyebrow}
          title={gallery.title}
          emphasis={gallery.emphasis}
          intro={gallery.intro}
          titleId="karya-title"
          className="mb-vgap"
        />

        <ul className="grid grid-flow-dense grid-cols-2 gap-x-3 gap-y-10 lg:grid-flow-row lg:grid-cols-12 lg:gap-x-6 lg:gap-y-24">
          {gallery.items.map((item) => (
            <GalleryItem key={item.id} item={item} onOpen={open} />
          ))}
        </ul>

        <FadeUp className="mt-vgap flex justify-start lg:justify-end">
          <TextLink href={gallery.more.href}>{gallery.more.label}</TextLink>
        </FadeUp>
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox items={gallery.items} index={openIndex} onIndexChange={setOpenIndex} onClose={close} />
        )}
      </AnimatePresence>
    </section>
  )
}
