import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { site, waLink } from '../../data/site.js'
import { useReduced } from '../../lib/hooks.js'
import { DUR, EASE, REDUCED_TRANSITION } from '../../lib/motion.js'
import { WhatsApp } from '../ui/Icons.jsx'

function useInView(id, initial) {
  const [inView, setInView] = useState(initial)

  useEffect(() => {
    const element = document.getElementById(id)
    if (!element) return undefined
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(element)
    return () => observer.disconnect()
  }, [id])

  return inView
}

export default function WhatsAppFab() {
  const reduced = useReduced()
  const heroVisible = useInView('beranda', true)
  const contactVisible = useInView('kontak', false)
  const footerVisible = useInView('footer', false)
  const show = !heroVisible && !contactVisible && !footerVisible

  const variants = reduced
    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
    : { hidden: { opacity: 0, y: 80 }, show: { opacity: 1, y: 0 } }

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          key="wa-fab"
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat via WhatsApp"
          className="fixed right-4 z-fab inline-flex size-13 items-center justify-center gap-2 rounded-pill bg-brass font-sans text-button text-ink shadow-float transition-[scale] duration-tap ease-soft active:scale-[.96] sm:w-auto sm:px-6 lg:hidden"
          style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom))' }}
          variants={variants}
          initial="hidden"
          animate="show"
          exit="hidden"
          transition={reduced ? REDUCED_TRANSITION : { duration: DUR.ui, ease: EASE.island }}
        >
          <WhatsApp size={20} />
          <span aria-hidden="true" className="hidden sm:inline">
            {site.ui.fabLabel}
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
