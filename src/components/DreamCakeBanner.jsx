import { useEffect, useRef, useState } from 'react'
import cakeVideo from '../assets/cakee.mp4'
import { CakeIcon, CheckCircleIcon } from './Icons'
import './DreamCakeBanner.css'

const CHECKLIST = ['Custom Design', 'Choice of Flavours', 'Premium Ingredients', 'Made Fresh']

function DreamCakeBanner() {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || !('IntersectionObserver' in window)) {
      setShouldLoad(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true)
          videoRef.current?.play().catch(() => {})
        } else {
          videoRef.current?.pause()
        }
      },
      { rootMargin: '250px 0px' },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (shouldLoad) {
      videoRef.current?.play().catch(() => {})
    }
  }, [shouldLoad])

  return (
    <section ref={sectionRef} className="dream-cake" id="custom-cakes">
      <div className="dream-cake__text">
        <h2 className="dream-cake__title">
          Bake Your
          <br />
          <span>Dream Cake</span>
        </h2>
        <p className="dream-cake__desc">
          Personalized cakes for birthdays, anniversaries, events &amp; more.
        </p>
      </div>

      <div className="dream-cake__visual">
        <video
          ref={videoRef}
          className="dream-cake__video"
          src={shouldLoad ? cakeVideo : undefined}
          preload="none"
          autoPlay
          muted
          loop
          playsInline
          aria-label="Custom cake being assembled"
        />
      </div>

      <div className="dream-cake__info">
        <ul className="dream-cake__checklist">
          {CHECKLIST.map((item, i) => (
            <li key={item}>
              {i > 0 && <span className="dream-cake__divider" aria-hidden="true" />}
              <span className="dream-cake__check">
                <CheckCircleIcon size={16} />
              </span>
              {item}
            </li>
          ))}
        </ul>
        <button type="button" className="btn btn--primary dream-cake__cta">
          <CakeIcon size={18} /> Custom Cake Order →
        </button>
      </div>
    </section>
  )
}

export default DreamCakeBanner
