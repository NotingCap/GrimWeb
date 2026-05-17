import { useState, useEffect } from 'react'
import { useTweaks } from './hooks/useTweaks'
import { Header } from './components/Header'
import { MobileMenu } from './components/MobileMenu'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Gallery } from './components/Gallery'
import { Collection } from './components/Collection'
import { Footer } from './components/Footer'
import { TweaksPanel } from './components/TweaksPanel'

const TWEAK_DEFAULTS = {
  bgAnimation: true,
  wordmarkScale: 100,
  foilPalette: ['#F9E08A', '#C9960A', '#9A6E08'],
  autoplay: false,
  autoplaySpeed: 4,
  showGallery: true,
  heroSub: 'Wear it your way · ใส่ได้ทุกวัน',
}

export default function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const r = document.documentElement
    r.style.setProperty('--wordmark-scale', tweaks.wordmarkScale / 100)
    r.style.setProperty('--bg-anim-opacity', tweaks.bgAnimation ? 1 : 0)
    r.style.setProperty('--gallery-display', tweaks.showGallery ? 'grid' : 'none')
  }, [tweaks.wordmarkScale, tweaks.bgAnimation, tweaks.showGallery])

  return (
    <>
      <Header onMenuOpen={() => setMobileMenuOpen(true)} />
      <MobileMenu open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      <main>
        <Hero heroSub={tweaks.heroSub} />
        <About />
        <Gallery />
        <Collection
          foilPalette={tweaks.foilPalette}
          autoplay={tweaks.autoplay}
          autoplaySpeed={tweaks.autoplaySpeed}
        />
      </main>
      <Footer />
      <TweaksPanel tweaks={tweaks} setTweak={setTweak} />
    </>
  )
}
