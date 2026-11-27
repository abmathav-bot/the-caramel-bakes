import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF, useProgress, Environment, ContactShadows, Center } from '@react-three/drei'
import { Box3, Vector3 } from 'three'
import { CakeIcon, CakeSliceIcon, RingIcon } from './Icons'
import './CakeViewer3D.css'

/* ── Models config — all GLB now ─────────────────── */
const MODELS = [
  // `hide` = node names to strip (the birthday GLB ships with a huge wooden table + plate;
  // the cake itself is nested under BASE, so only the two mesh nodes are removed)
  { id: 'birthday', label: 'Birthday', Icon: CakeIcon, file: '/birthday_cake.glb', hide: ['BASE_Mat_0', 'BASE_PLATE_tex_0'] },
  { id: 'cake', label: 'Cake', Icon: CakeSliceIcon, file: '/cake.glb' },
  { id: 'wedding', label: 'Wedding', Icon: RingIcon, file: '/wedding_cake_-_traditional.glb' },
]

/* Every model is scaled so its largest dimension equals this (world units) */
const TARGET_SIZE = 2.6

/* Horizontal slide distance (off-screen) and transition duration */
const SLIDE_OFFSET = 5.2
const SLIDE_DURATION = 0.65

/* ── Centered HTML loading overlay (no Three.js Html portal overhead) ── */
function LoadingOverlay() {
  const { active, progress } = useProgress()
  if (!active) return null

  return (
    <div className="cake3d__loader-overlay" aria-live="polite">
      <div className="cake3d__loader">
        <div className="cake3d__loader-ring" />
        <span>{Math.round(progress)}%</span>
      </div>
    </div>
  )
}

/* ── Auto-spin group ─────────────────────────────── */
function Spinner({ children, speed = 0.45 }) {
  const ref = useRef()
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += Math.min(delta, 0.05) * speed
  })
  return <group ref={ref}>{children}</group>
}

/* ── GLB model ───────────────────────────────────── */
function GlbModel({ file, hide = [], onReady }) {
  const { scene } = useGLTF(file)

  const { model, scale } = useMemo(() => {
    // Clone so we never mutate drei's cached scene between mounts
    const clone = scene.clone(true)
    clone.position.set(0, 0, 0)
    clone.rotation.set(0, 0, 0)
    clone.scale.set(1, 1, 1)

    hide.forEach((name) => {
      const node = clone.getObjectByName(name)
      node?.removeFromParent()
    })
    clone.updateMatrixWorld(true)

    const size = new Box3().setFromObject(clone).getSize(new Vector3())
    const maxDim = Math.max(size.x, size.y, size.z)
    return { model: clone, scale: maxDim > 0 ? TARGET_SIZE / maxDim : 1 }
  }, [scene, hide])

  useEffect(() => {
    onReady?.()
  }, [onReady])

  return (
    <Center>
      <Spinner>
        <group scale={scale}>
          <primitive object={model} />
        </group>
      </Spinner>
    </Center>
  )
}

/* ── Slide wrapper: enters from right, exits to left ── */
function SlideSlot({ index, isActive, startCentered = false, onExited, file, hide }) {
  const [initialX] = useState(() => (startCentered ? 0 : SLIDE_OFFSET))
  const groupRef = useRef()
  const wasActive = useRef(isActive)
  const ready = useRef(startCentered)
  const anim = useRef({
    active: false,
    from: initialX,
    to: 0,
    elapsed: 0,
  })

  const handleReady = useCallback(() => {
    if (ready.current) return
    ready.current = true
    if (wasActive.current) {
      if (groupRef.current) groupRef.current.position.x = SLIDE_OFFSET
      anim.current = { active: true, from: SLIDE_OFFSET, to: 0, elapsed: 0 }
    }
  }, [])

  useEffect(() => {
    if (isActive === wasActive.current) return
    wasActive.current = isActive

    const currentX = groupRef.current ? groupRef.current.position.x : 0
    if (isActive) {
      if (ready.current) {
        if (groupRef.current) groupRef.current.position.x = SLIDE_OFFSET
        anim.current = { active: true, from: SLIDE_OFFSET, to: 0, elapsed: 0 }
      }
    } else if (ready.current) {
      anim.current = { active: true, from: currentX, to: -SLIDE_OFFSET, elapsed: 0 }
    } else {
      onExited?.(index)
    }
  }, [isActive, index, onExited])

  useFrame((_, delta) => {
    const group = groupRef.current
    if (!group || !anim.current.active) return

    anim.current.elapsed += Math.min(delta, 0.05)
    const t = Math.min(anim.current.elapsed / SLIDE_DURATION, 1)
    const eased = 1 - Math.pow(1 - t, 3)

    group.position.x = anim.current.from + (anim.current.to - anim.current.from) * eased

    if (t >= 1) {
      anim.current.active = false
      if (!wasActive.current) {
        onExited?.(index)
      }
    }
  })

  return (
    <group ref={groupRef} position={[initialX, 0, 0]}>
      <Suspense fallback={null}>
        <GlbModel file={file} hide={hide} onReady={handleReady} />
      </Suspense>
    </group>
  )
}

/* ── Main component ──────────────────────────────── */
export default function CakeViewer3D() {
  const [active, setActive] = useState(0)
  const [exitingIndices, setExitingIndices] = useState([])
  const [hasInteracted, setHasInteracted] = useState(false)
  const preloadedFiles = useRef(new Set([MODELS[0].file]))

  const preloadModel = useCallback((file) => {
    if (!file || preloadedFiles.current.has(file)) return
    preloadedFiles.current.add(file)
    useGLTF.preload(file)
  }, [])

  const selectModel = useCallback((nextIndex) => {
    setHasInteracted(true)
    setActive((prev) => {
      if (prev === nextIndex) return prev
      setExitingIndices((list) => {
        const withoutNext = list.filter((idx) => idx !== nextIndex)
        return withoutNext.includes(prev) ? withoutNext : [...withoutNext, prev]
      })
      return nextIndex
    })
  }, [])

  const handleExited = useCallback((index) => {
    setExitingIndices((list) => list.filter((idx) => idx !== index))
  }, [])

  /* Auto-switch every 15 seconds (resets on manual selection) */
  useEffect(() => {
    const timer = setTimeout(() => {
      selectModel((active + 1) % MODELS.length)
    }, 15000)
    return () => clearTimeout(timer)
  }, [active, selectModel])

  /* Idle-preload only the next model in queue rather than all 38 MB at startup */
  useEffect(() => {
    const nextFile = MODELS[(active + 1) % MODELS.length].file
    if (preloadedFiles.current.has(nextFile)) return undefined

    let idleId = null
    const timer = setTimeout(() => {
      if ('requestIdleCallback' in window) {
        idleId = window.requestIdleCallback(() => preloadModel(nextFile), { timeout: 3000 })
      } else {
        preloadModel(nextFile)
      }
    }, 4500)

    return () => {
      clearTimeout(timer)
      if (idleId !== null && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId)
      }
    }
  }, [active, preloadModel])

  /* Render only the active model plus any model currently sliding out */
  const mountedIndices = useMemo(() => {
    const indices = new Set(exitingIndices)
    indices.add(active)
    return Array.from(indices)
  }, [active, exitingIndices])

  return (
    <div className="cake3d">
      <div className="cake3d__canvas-wrap">
        <Canvas
          camera={{ position: [0, 1.1, 5], fov: 42 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={0.75} />
          <directionalLight position={[5, 8, 5]} intensity={1.5} />
          <pointLight position={[-4, 2, -4]} intensity={0.7} color="#f3c97a" />

          {mountedIndices.map((idx) => {
            const m = MODELS[idx]
            return (
              <SlideSlot
                key={m.id}
                index={idx}
                isActive={idx === active}
                startCentered={!hasInteracted && idx === 0}
                onExited={handleExited}
                file={m.file}
                hide={m.hide}
              />
            )
          })}

          <Suspense fallback={null}>
            <ContactShadows
              position={[0, -1.6, 0]}
              opacity={0.3}
              scale={6}
              blur={2.5}
              resolution={256}
              smooth={false}
              frames={50}
            />
            <Environment preset="city" resolution={128} />
          </Suspense>
        </Canvas>
        <LoadingOverlay />
      </div>

      {/* Model tabs */}
      <div className="cake3d__tabs">
        {MODELS.map(({ id, label, Icon, file }, i) => (
          <button
            key={id}
            className={`cake3d__tab${active === i ? ' is-active' : ''}`}
            onMouseEnter={() => preloadModel(file)}
            onFocus={() => preloadModel(file)}
            onClick={() => selectModel(i)}
          >
            <Icon size={16} />
            <span>{label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
