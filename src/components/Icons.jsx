const baseProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.85,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  focusable: 'false',
}

export function CakeIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} className={className} {...baseProps}>
      <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" />
      <path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1" />
      <path d="M2 21h20" />
      <path d="M7 8v3" />
      <path d="M12 8v3" />
      <path d="M17 8v3" />
      <path d="M7 4h.01" />
      <path d="M12 4h.01" />
      <path d="M17 4h.01" />
    </svg>
  )
}

export function CakeSliceIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} className={className} {...baseProps}>
      <circle cx="9" cy="7" r="2" />
      <path d="M7.2 7.9 3 11v9c0 .6.4 1 1 1h16c.6 0 1-.4 1-1v-9c0-2-3-6-7-8l-3.6 2.6" />
      <path d="M16 13H3" />
      <path d="M16 17H3" />
    </svg>
  )
}

export function RingIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} className={className} {...baseProps}>
      <circle cx="9" cy="14" r="5" />
      <circle cx="15" cy="14" r="5" />
      <path d="M12 6l1.5-2.5h-3L12 6z" />
    </svg>
  )
}

export function PartyIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} className={className} {...baseProps}>
      <path d="M5.8 11.3 2 22l10.7-3.8" />
      <path d="M4 3h.01" />
      <path d="M22 8h.01" />
      <path d="M15 2h.01" />
      <path d="M22 20h.01" />
      <path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10" />
      <path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11-.11.7-.72 1.22-1.43 1.22H17" />
      <path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98-.7.11-1.22.72-1.22 1.43V7" />
      <path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z" />
    </svg>
  )
}

export function GiftIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} className={className} {...baseProps}>
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M12 8v13" />
      <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
      <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
    </svg>
  )
}

export function HeartIcon({ size = 18, filled = false, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      className={className}
      {...baseProps}
      fill={filled ? '#d6334c' : 'none'}
      stroke={filled ? '#d6334c' : 'currentColor'}
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  )
}

export function CartIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} className={className} {...baseProps}>
      <circle cx="9" cy="20" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="18" cy="20" r="1.5" fill="currentColor" stroke="none" />
      <path d="M2 3h3l2.6 12.2a1.5 1.5 0 0 0 1.5 1.2h9.2a1.5 1.5 0 0 0 1.5-1.1L21.5 7H6" />
    </svg>
  )
}

export function BookOpenIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} className={className} {...baseProps}>
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  )
}

export function LeafIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} className={className} {...baseProps}>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  )
}

export function CheckCircleIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} className={className} {...baseProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

export function MapPinIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} className={className} {...baseProps}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

export function PhoneIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} className={className} {...baseProps}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

export function CupcakeIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} className={className} {...baseProps}>
      <path d="M7 14h10l-1.5 7h-7z" />
      <path d="M5 14a3 3 0 0 1 .5-5.95A4 4 0 0 1 12 5a4 4 0 0 1 6.5 3.05A3 3 0 0 1 19 14z" />
      <path d="M12 5V3" />
    </svg>
  )
}

export function PaletteIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} className={className} {...baseProps}>
      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
      <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
      <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
    </svg>
  )
}

export function AwardIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} className={className} {...baseProps}>
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  )
}

export function PizzaIcon({ size = 22, className = '' }) {
  return (
    <svg width={size} height={size} className={className} {...baseProps}>
      <path d="M15 11h.01" />
      <path d="M11 15h.01" />
      <path d="M16 16h.01" />
      <path d="m2 16 20 6-6-20A20 20 0 0 0 2 16" />
      <path d="M5.71 17.11a17.04 17.04 0 0 1 11.4-11.4" />
    </svg>
  )
}

export function BurgerIcon({ size = 22, className = '' }) {
  return (
    <svg width={size} height={size} className={className} {...baseProps}>
      <path d="M4 11h16a1 1 0 0 0 1-1c0-3.5-4-6-9-6s-9 2.5-9 6a1 1 0 0 0 1 1Z" />
      <path d="M3 14h18" />
      <path d="M4 17h16v1a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1Z" />
    </svg>
  )
}

export function PastaIcon({ size = 22, className = '' }) {
  return (
    <svg width={size} height={size} className={className} {...baseProps}>
      <path d="M3 13h18a8 8 0 0 1-18 0Z" />
      <path d="M7 13c0-2 2-3 5-3s5 1 5 3" />
      <path d="M8 7c1-2 3-2 4-4" />
      <path d="M14 7c1-2 2-2 3-4" />
    </svg>
  )
}

export function ShakeIcon({ size = 22, className = '' }) {
  return (
    <svg width={size} height={size} className={className} {...baseProps}>
      <path d="m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8" />
      <path d="M5 8h14" />
      <path d="M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0" />
      <path d="m12 8 1-6h2" />
    </svg>
  )
}

export function FriesIcon({ size = 22, className = '' }) {
  return (
    <svg width={size} height={size} className={className} {...baseProps}>
      <path d="M6 10h12l-1.2 10H7.2L6 10Z" />
      <path d="M8 10V5" />
      <path d="M12 10V3" />
      <path d="M16 10V6" />
    </svg>
  )
}
