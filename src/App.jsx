import { useCallback, useEffect, useRef, useState } from 'react'
import bgVideo from './assets/bg-video.mp4'
import IntroSplash from './components/IntroSplash'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BestsellingCakes from './components/BestsellingCakes'
import DreamCakeBanner from './components/DreamCakeBanner'
import AboutUs from './components/AboutUs'
import ContactUs from './components/ContactUs'
import Footer from './components/Footer'
import MenuPage from './components/MenuPage'
import './App.css'

function App() {
  const [showIntro, setShowIntro] = useState(true)
  const [currentPage, setCurrentPage] = useState('home')
  const bgVideoRef = useRef(null)
  const handleIntroFinish = useCallback(() => setShowIntro(false), [])

  const applySlowPlayback = useCallback(() => {
    const video = bgVideoRef.current
    if (video) {
      video.defaultPlaybackRate = 0.5
      video.playbackRate = 0.5
    }
  }, [])

  useEffect(() => {
    applySlowPlayback()
  }, [applySlowPlayback])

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
      <video
        ref={bgVideoRef}
        className="bg-video"
        src={bgVideo}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        onLoadedMetadata={applySlowPlayback}
        onPlay={applySlowPlayback}
      />
      {showIntro && <IntroSplash onFinish={handleIntroFinish} />}
      <div className="page" aria-hidden={showIntro}>
        <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
        {currentPage === 'menu' ? (
          <MenuPage onBackHome={() => handleNavigate('home', '#home')} />
        ) : (
          <>
            <Hero onSeeMenu={() => handleNavigate('menu')} />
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
