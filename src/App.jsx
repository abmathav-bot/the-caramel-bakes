import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import bgVideo from './assets/bg-video.mp4'
import IntroSplash from './components/IntroSplash'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BestsellingCakes from './components/BestsellingCakes'
import DreamCakeBanner from './components/DreamCakeBanner'
import AboutUs from './components/AboutUs'
import ContactUs from './components/ContactUs'
import Footer from './components/Footer'
import './App.css'

const MenuPage = lazy(() => import('./components/MenuPage'))

function App() {
  const [showIntro, setShowIntro] = useState(true)
  const [load3D, setLoad3D] = useState(false)
  const [currentPage, setCurrentPage] = useState('home')
  const bgVideoRef = useRef(null)

  const handlePreloadNext = useCallback(() => setLoad3D(true), [])
  const handleIntroFinish = useCallback(() => {
    setLoad3D(true)
    setShowIntro(false)
  }, [])

  const applySlowPlayback = useCallback(() => {
    const video = bgVideoRef.current
    if (video) {
      video.defaultPlaybackRate = 0.5
      video.playbackRate = 0.5
    }
  }, [])

  useEffect(() => {
    if (showIntro) return undefined
    applySlowPlayback()

    const handleVisibility = () => {
      const video = bgVideoRef.current
      if (!video) return
      if (document.hidden) {
        video.pause()
      } else {
        applySlowPlayback()
        video.play().catch(() => {})
      }
    }

    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [showIntro, applySlowPlayback])

  const handleNavigate = useCallback((page, hash) => {
    setCurrentPage(page)
    if (page === 'menu') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    if (hash) {
      requestAnimationFrame(() => {
        const target = document.querySelector(hash)
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' })
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  return (
    <>
      {!showIntro && (
        <video
          ref={bgVideoRef}
          className="bg-video"
          src={bgVideo}
          preload="metadata"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          onLoadedMetadata={applySlowPlayback}
          onPlay={applySlowPlayback}
        />
      )}
      {showIntro && (
        <IntroSplash
          onPreloadNext={handlePreloadNext}
          onFinish={handleIntroFinish}
        />
      )}
      <div className="page" aria-hidden={showIntro}>
        <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
        {currentPage === 'menu' ? (
          <Suspense fallback={<div className="page__loading">Loading menu…</div>}>
            <MenuPage onBackHome={() => handleNavigate('home', '#home')} />
          </Suspense>
        ) : (
          <>
            <Hero onSeeMenu={() => handleNavigate('menu')} load3D={load3D} />
            <BestsellingCakes />
            <DreamCakeBanner />
            <AboutUs />
            <ContactUs />
          </>
        )}
        <Footer onNavigate={handleNavigate} />
      </div>
    </>
  )
}

export default App
