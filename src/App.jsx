import { useState, useEffect } from 'react'
import ParticleCanvas from './components/ParticleCanvas'
import OpeningScreen from './components/OpeningScreen'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import CoupleSection from './components/CoupleSection'
import WeddingDetails from './components/WeddingDetails'
import CountdownTimer from './components/CountdownTimer'
import LocationSection from './components/LocationSection'
import ClosingSection from './components/ClosingSection'
import FloatingActions from './components/FloatingActions'
import MusicPlayer from './components/MusicPlayer'
import WedoraFooter from './components/WedoraFooter'

function App() {
  const [isExiting, setIsExiting] = useState(false)
  const [showMain, setShowMain]   = useState(false)
  const [burstKey, setBurstKey]   = useState(0)

  const handleTriggerBurst = () => {
    setBurstKey((k) => k + 1)
  }

  const handleOpen = () => {
    setIsExiting(true)
    setBurstKey((k) => k + 1)
    setTimeout(() => setShowMain(true), 880)
  }

  useEffect(() => {
    if (!showMain) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          io.unobserve(e.target)
        }
      }),
      { threshold: 0.04, rootMargin: '0px 0px 40px 0px' }
    )

    const revealVisibleOrNearby = () => {
      document.querySelectorAll('.fade-in-up, .photo-frame-reveal, .bloom-on-scroll').forEach(el => {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight + 60) {
          el.classList.add('visible')
        } else {
          io.observe(el)
        }
      })
    }

    const t = setTimeout(revealVisibleOrNearby, 80)
    return () => { clearTimeout(t); io.disconnect() }
  }, [showMain])

  return (
    <div className="app">
      <ParticleCanvas
        active={true}
        intensity={showMain ? 'normal' : 'gentle'}
        burstKey={burstKey}
      />
      {!showMain && (
        <OpeningScreen
          onOpen={handleOpen}
          onTriggerBurst={handleTriggerBurst}
          isExiting={isExiting}
        />
      )}
      {showMain && (
        <main className="main-invitation">
          <Navbar />
          <HeroSection />
          <CoupleSection />
          <WeddingDetails />
          <CountdownTimer />
          <LocationSection />
          <ClosingSection />
          <FloatingActions />
          <MusicPlayer />
          <WedoraFooter />
        </main>
      )}
    </div>
  )
}

export default App
