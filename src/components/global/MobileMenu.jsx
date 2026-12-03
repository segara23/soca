import { motion, useIsPresent } from 'motion/react'
import { useRef } from 'react'
import { site } from '../../data/site.js'
import { cn } from '../../lib/cn.js'
import { useFocusTrap, useLockScroll, useReduced } from '../../lib/hooks.js'
import { DUR, EASE, REDUCED_TRANSITION, STAGGER, fadeUpVariants, staggerDelay } from '../../lib/motion.js'
import { anchorProps } from '../../lib/scroll.js'
import { Button } from '../ui/Button.jsx'
import { Instagram } from '../ui/Icons.jsx'

const LINES_CLOSED = [
  { y: -3, rotate: 0 },
  { y: 3, rotate: 0 },
]
const LINES_CROSSED = [
  { y: 0, rotate: 45 },
  { y: 0, rotate: -45 },
]
const LINK_START = 0.12
const LINK_DURATION = 0.7
const FOOTER_DELAY = LINK_START + staggerDelay(site.nav.length, STAGGER.rows)

/** Two 18px lines 6px apart that cross into an X. `morphOnMount` plays the morph when it first renders. */
export function MenuIcon({ open, morphOnMount = false }) {
  return (
    <span aria-hidden="true" className="relative block h-3.5 w-[18px]">
      {LINES_CLOSED.map((closed, index) => (
        <motion.span
          key={index}
          className="absolute inset-x-0 top-1/2 block h-px bg-current"
          initial={morphOnMount ? closed : false}
          animate={open ? LINES_CROSSED[index] : closed}
          transition={{ duration: DUR.short, ease: EASE.island }}
        />
      ))}
    </span>
  )
}

/**
 * Full-screen mobile navigation. Rendered by <Nav> inside AnimatePresence, so it only exists while open.
 * Traps focus, closes on Esc, stops Lenis and returns focus to the trigger as soon as it starts closing.
 */
export default function MobileMenu({ id, active, onClose }) {
  const ref = useRef(null)
  const isPresent = useIsPresent()
  const reduced = useReduced()

  useLockScroll(isPresent)
  useFocusTrap(ref, isPresent, onClose)

  const rise = (index) =>
    reduced
      ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: REDUCED_TRANSITION } }
      : {
          hidden: { y: '110%' },
          show: {
            y: '0%',
            transition: {
              duration: LINK_DURATION,
              ease: EASE.expo,
              delay: LINK_START + staggerDelay(index, STAGGER.rows),
            },
          },
        }

  return (
    <motion.div
      ref={ref}
      id={id}
      role="dialog"
      aria-modal="true"
      aria-label="Menu navigasi"
      className="fixed inset-0 z-menu bg-ink/94 backdrop-blur-[24px] lg:hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: reduced ? REDUCED_TRANSITION : { duration: DUR.short, ease: EASE.island } }}
      exit={{ opacity: 0, transition: reduced ? REDUCED_TRANSITION : { duration: DUR.micro, ease: EASE.island } }}
    >
      <div data-lenis-prevent className="flex h-full flex-col overflow-y-auto overscroll-contain">
        {/* Sits exactly over the nav bar, so the trigger appears to morph into this close button. */}
        <div className="px-3 pt-3">
          <div className="flex h-13 items-center justify-between rounded-pill border border-line bg-surface/72 pr-1 pl-5">
            <a
              {...anchorProps('beranda', onClose)}
              aria-label={`${site.brand.name}, kembali ke beranda`}
              className="flex min-h-11 items-center font-display text-[1.25rem] leading-none font-normal text-bone active:opacity-75"
            >
              {site.brand.short}
            </a>
            <button
              type="button"
              onClick={onClose}
              className="flex h-11 items-center gap-3 rounded-pill px-4 text-bone active:opacity-75"
            >
              <span className="mono-caps">{site.ui.menuClose}</span>
              <MenuIcon open morphOnMount />
            </button>
          </div>
        </div>

        <nav aria-label="Menu" className="page-container flex flex-1 flex-col justify-center py-12">
          <motion.ol initial="hidden" animate="show" className="flex flex-col gap-2">
            {site.nav.map((item, index) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    {...anchorProps(item.id, onClose)}
                    aria-current={isActive ? 'location' : undefined}
                    className="block py-1 text-bone active:opacity-75"
                  >
                    <span className="-mt-1 -mb-3 block overflow-clip pt-1 pr-2 pb-3">
                      <motion.span variants={rise(index)} className="flex items-baseline gap-4">
                        <span className="w-6 shrink-0 mono-caps text-brass">{String(index + 1).padStart(2, '0')}</span>
                        <span className={cn('font-display text-h2 font-light', isActive && 'italic')}>{item.label}</span>
                      </motion.span>
                    </span>
                  </a>
                </li>
              )
            })}
          </motion.ol>
        </nav>

        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUpVariants({ reduced, y: 16, delay: FOOTER_DELAY, duration: LINK_DURATION })}
          className="page-container pb-[max(1.5rem,env(safe-area-inset-bottom))]"
        >
          <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <Button href={site.menu.cta.href} full className="sm:w-auto">
              {site.menu.cta.label}
            </Button>
            <a
              href={site.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 self-start mono-caps text-mute active:opacity-75 sm:self-auto pointer-fine:hover:text-bone"
            >
              <Instagram size={16} />
              {site.contact.instagramDisplay}
            </a>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
