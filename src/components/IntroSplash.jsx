import { useEffect, useRef, useState } from 'react'
import introVideo from '../assets/intro-drip.mp4'
import logo from '../assets/logo.png'
import './IntroSplash.css'

const HOLD_MS = 900
const DOCK_MS = 750

function IntroSplash({ onFinish, onPreloadNext }) {
  const [phase, setPhase] = useState('video')
  const videoRef = useRef(null)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    if (phase !== 'video') return undefined

    const video = videoRef.current
    const toFreeze = () => setPhase('freeze')

    if (video) {
      video.play().catch(() => {})
      video.addEventListener('ended', toFreeze)
    }
    const fallback = setTimeout(toFreeze, 5500)

    return () => {
      video?.removeEventListener('ended', toFreeze)
      clearTimeout(fallback)
    }
  }, [phase])

  useEffect(() => {
    if (phase !== 'freeze') return undefined
    onPreloadNext?.()
    const t = setTimeout(() => setPhase('dock'), HOLD_MS)
    return () => clearTimeout(t)
  }, [phase, onPreloadNext])

  useEffect(() => {
    if (phase !== 'dock') return undefined
    const t = setTimeout(onFinish, DOCK_MS)
    return () => clearTimeout(t)
  }, [phase, onFinish])

  return (
    <div className={`intro intro--${phase}`} role="presentation" aria-hidden="true">
      <div className="intro__bg" />

      <div className="intro__box">
        <video
          ref={videoRef}
          className="intro__video"
          src={introVideo}
          muted
          playsInline
          autoPlay
        />

        <img className="intro__logo" src={logo} alt="The Caramel Bakes" />
      </div>
    </div>
  )
}

export default IntroSplash
