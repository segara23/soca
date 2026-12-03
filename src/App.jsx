import { MotionConfig } from 'motion/react'
import Cursor from './components/global/Cursor.jsx'
import FrameCounter from './components/global/FrameCounter.jsx'
import Intro from './components/global/Intro.jsx'
import Nav from './components/global/Nav.jsx'
import ScrollProgress from './components/global/ScrollProgress.jsx'
import WhatsAppFab from './components/global/WhatsAppFab.jsx'
import Alasan from './components/sections/Alasan.jsx'
import Faq from './components/sections/Faq.jsx'
import Footer from './components/sections/Footer.jsx'
import Hero from './components/sections/Hero.jsx'
import Karya from './components/sections/Karya.jsx'
import Kontak from './components/sections/Kontak.jsx'
import Layanan from './components/sections/Layanan.jsx'
import Proses from './components/sections/Proses.jsx'
import Sewa from './components/sections/Sewa.jsx'
import Tentang from './components/sections/Tentang.jsx'
import { site } from './data/site.js'
import { IntroProvider } from './lib/intro.jsx'
import { anchorProps } from './lib/scroll.js'
import { SmoothScroll } from './lib/SmoothScroll.jsx'

export default function App() {
  return (
    // reducedMotion="user" is a safety net: motion drops transform animations under reduced motion.
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <IntroProvider>
          <a className="skip-link" {...anchorProps('tentang')}>
            {site.ui.skipLink}
          </a>
          <Intro />
          <ScrollProgress />
          <Nav />
          <main id="main">
            <Hero />
            <Tentang />
            <Layanan />
            <Karya />
            <Sewa />
            <Proses />
            <Alasan />
            <Faq />
            <Kontak />
          </main>
          <Footer />
          <FrameCounter />
          <WhatsAppFab />
          <Cursor />
          <div className="grain" aria-hidden="true" />
        </IntroProvider>
      </SmoothScroll>
    </MotionConfig>
  )
}
