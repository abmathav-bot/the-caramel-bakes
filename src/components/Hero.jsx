import { lazy, Suspense } from 'react'
import './Hero.css'
import { BookOpenIcon, CakeIcon, GiftIcon, HeartIcon, PartyIcon, RingIcon } from './Icons'

const CakeViewer3D = lazy(() => import('./CakeViewer3D'))

const FEATURES = [
  { Icon: CakeIcon, label: 'Birthday' },
  { Icon: RingIcon, label: 'Anniversary' },
  { Icon: PartyIcon, label: 'Events' },
  { Icon: GiftIcon, label: '& More' },
]

function Hero({ onSeeMenu, load3D = true }) {
  return (
    <section className="hero" id="home">
      <div className="hero__content">
        <p className="hero__eyebrow">
          <span className="hero__rule" /> FRESHLY BAKED <span className="hero__rule" />
        </p>
        <h1 className="hero__title">
          Custom Cakes for Your
          <br />
          <span className="hero__title-accent">Special Moments</span>
          <svg
            className="hero__swoosh"
            viewBox="0 0 220 24"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M2 14C40 2 100 2 140 14C160 20 190 20 218 8"
              fill="none"
              stroke="var(--gold)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <span className="hero__heart" aria-hidden="true">
            <HeartIcon size={18} />
          </span>
        </h1>

        <ul className="hero__features">
          {FEATURES.map(({ Icon, label }, i) => (
            <li key={label}>
              {i > 0 && <span className="hero__divider" aria-hidden="true" />}
              <span className="hero__feature-icon">
                <Icon size={18} />
              </span>
              <span>{label}</span>
            </li>
          ))}
        </ul>

        <div className="hero__cta">
          <button type="button" className="btn btn--primary">
            <CakeIcon size={18} /> Order Custom Cake →
          </button>
          <button type="button" className="btn btn--outline" onClick={onSeeMenu}>
            <BookOpenIcon size={18} /> See the Menu
          </button>
        </div>
      </div>

      <div className="hero__visual">
        {load3D ? (
          <Suspense
            fallback={
              <div className="hero__viewer-fallback" aria-label="Loading 3D cake viewer">
                <div className="hero__viewer-ring" />
              </div>
            }
          >
            <CakeViewer3D />
          </Suspense>
        ) : (
          <div className="hero__viewer-fallback" aria-hidden="true">
            <div className="hero__viewer-ring" />
          </div>
        )}
      </div>
    </section>
  )
}

export default Hero
