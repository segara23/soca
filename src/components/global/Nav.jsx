import { AnimatePresence, motion, useAnimate } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { site } from '../../data/site.js'
import { cn } from '../../lib/cn.js'
import { useActiveSection, useIsDesktop } from '../../lib/hooks.js'
import { DUR, EASE } from '../../lib/motion.js'
import { anchorProps, useLenis } from '../../lib/scroll.js'
import { useIntro } from '../../lib/useIntro.js'
import { Button } from '../ui/Button.jsx'
import MobileMenu, { MenuIcon } from './MobileMenu.jsx'

const MENU_ID = 'menu-navigasi'
const NAV_IDS = site.nav.map((item) => item.id)
// Seconds from page load (spec D): 1.9s after the shutter intro, 0.6s on a return visit.
const ENTER = { intro: 1.9, returning: 0.6, duration: 0.6, y: -12 }
const HIDE_AFTER_PX = 120

export default function Nav() {
  const { playIntro, returning, introDone } = useIntro()
  const isDesktop = useIsDesktop()
  const active = useActiveSection(NAV_IDS)
  const [menuOpen, setMenuOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scope, animate] = useAnimate()
  const entrance = useRef(null)

  const choreographed = playIntro || returning
  // The menu is mobile-only; crossing to desktop simply stops rendering it.
  const menuVisible = menuOpen && !isDesktop
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useEffect(() => {
    if (!choreographed) return undefined
    const controls = animate(
      scope.current,
      { opacity: 1, y: 0 },
      { duration: ENTER.duration, ease: EASE.island, delay: playIntro ? ENTER.intro : ENTER.returning },
    )
    entrance.current = controls
    return () => controls.stop()
  }, [animate, scope, choreographed, playIntro])

  // A skipped intro settles the island within 200ms.
  useEffect(() => {
    if (!playIntro || !introDone) return
    entrance.current?.stop()
    animate(scope.current, { opacity: 1, y: 0 }, { duration: DUR.reduced, ease: EASE.soft })
  }, [animate, scope, playIntro, introDone])

  // Lenis is absent under reduced motion, so the island then never hides.
  useLenis((lenis) => {
    if (menuVisible) return
    if (lenis.scroll < HIDE_AFTER_PX) setHidden(false)
    else if (lenis.direction === 1) setHidden(true)
    else if (lenis.direction === -1) setHidden(false)
  })

  return (
    <>
      <motion.div
        ref={scope}
        initial={choreographed ? { opacity: 0, y: ENTER.y } : false}
        className="pointer-events-none fixed inset-x-0 top-0 z-nav"
      >
        <div
          className={cn(
            'flex justify-center px-3 pt-3 transition-transform duration-ui ease-island lg:px-0 lg:pt-4',
            hidden && !menuVisible && '-translate-y-[140%]',
          )}
        >
          <nav
            aria-label="Navigasi utama"
            onFocus={() => setHidden(false)}
            className="pointer-events-auto flex h-13 w-full items-center justify-between rounded-pill border border-line bg-surface/72 pr-1 pl-5 shadow-float backdrop-blur-[16px] lg:h-14 lg:w-max lg:justify-start lg:gap-6 lg:pr-1.5"
          >
            <a
              {...anchorProps('beranda')}
              aria-label={`${site.brand.name}, kembali ke beranda`}
              className="flex min-h-11 items-center font-display text-[1.25rem] leading-none font-normal text-bone active:opacity-75"
            >
              {site.brand.short}
            </a>

            <ul className="hidden items-center lg:flex">
              {site.nav.map((item) => {
                const isActive = active === item.id
                return (
                  <li key={item.id}>
                    <a
                      {...anchorProps(item.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'relative flex h-11 items-center px-3 text-small font-medium active:opacity-75',
                        isActive ? 'text-bone' : 'text-mute pointer-fine:hover:text-bone',
                      )}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute bottom-1 left-1/2 block size-1 -translate-x-1/2 rounded-pill bg-brass transition-[opacity,scale] duration-ui ease-expo',
                          isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0',
                        )}
                      />
                    </a>
                  </li>
                )
              })}
            </ul>

            <div className="hidden lg:block">
              <Button href={site.navCta.href} className="min-h-11! py-1! pr-1! pl-5!">
                {site.navCta.label}
              </Button>
            </div>

            <button
              type="button"
              data-testid="menu-toggle"
              aria-expanded={menuVisible}
              aria-controls={MENU_ID}
              onClick={() => setMenuOpen((open) => !open)}
              className="flex h-11 items-center gap-3 rounded-pill px-4 text-bone active:opacity-75 lg:hidden"
            >
              <span className="mono-caps">{site.ui.menuOpen}</span>
              <MenuIcon open={menuVisible} />
            </button>
          </nav>
        </div>
      </motion.div>

      <AnimatePresence>
        {menuVisible && <MobileMenu id={MENU_ID} active={active} onClose={closeMenu} />}
      </AnimatePresence>
    </>
  )
}
