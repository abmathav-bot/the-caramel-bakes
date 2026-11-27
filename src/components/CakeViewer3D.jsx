import { Suspense, useRef, useState, useEffect, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF, useProgress, Html, Environment, ContactShadows, Center } from '@react-three/drei'
import { Box3, Vector3 } from 'three'
import { CakeIcon, CakeSliceIcon, RingIcon } from './Icons'
import './CakeViewer3D.css'

/* ── Models config — all GLB now ─────────────────── */
const MODELS = [
  // `hide` = node names to strip (the birthday GLB ships with a huge wooden table + plate;
  // the cake itself is nested under BASE, so only the two mesh nodes are removed)
  { id: 'birthday', label: 'Birthday', Icon: CakeIcon,      file: '/birthday_cake.glb', hide: ['BASE_Mat_0', 'BASE_PLATE_tex_0'] },
  { id: 'cake',     label: 'Cake',     Icon: CakeSliceIcon, file: '/cake.glb' },
  { id: 'wedding',  label: 'Wedding',  Icon: RingIcon,      file: '/wedding_cake_-_traditional.glb' },
]

/* Every model is scaled so its largest dimension equals this (world units) */
const TARGET_SIZE = 2.6

/* Horizontal slide distance (off-screen) and transition duration */
const SLIDE_OFFSET = 5.2
const SLIDE_DURATION = 0.65

/* Preload all models upfront */
MODELS.forEach(m => useGLTF.preload(m.file))

/* ── Loading overlay ─────────────────────────────── */
function Loader() {
  const { progress } = useProgress()
  return (
    <Html center>
      <div className="cake3d__loader">
        <div className="cake3d__loader-ring" />
        <span>{Math.round(progress)}%</span>
      </div>
    </Html>
  )
}

/* ── Auto-spin group ─────────────────────────────── */
function Spinner({ children, speed = 0.45 }) {
  const ref = useRef()
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * speed
  })
  return <group ref={ref}>{children}</group>
}

/* ── GLB model ───────────────────────────────────── */
function GlbModel({ file, hide = [] }) {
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
function SlideSlot({ isActive, children }) {
  const [initialActive] = useState(isActive)
  const groupRef = useRef()
  const wasActive = useRef(isActive)
  const anim = useRef({
    active: false,
    from: isActive ? 0 : SLIDE_OFFSET,
    to: isActive ? 0 : SLIDE_OFFSET,
    elapsed: 0,
  })

  useEffect(() => {
    if (isActive === wasActive.current) return
    wasActive.current = isActive

    const currentX = groupRef.current ? groupRef.current.position.x : 0
    if (isActive) {
      // Enter from the right side
      if (groupRef.current) {
        groupRef.current.position.x = SLIDE_OFFSET
        groupRef.current.visible = true
      }
      anim.current = { active: true, from: SLIDE_OFFSET, to: 0, elapsed: 0 }
    } else {
      // Exit to the left side
      anim.current = { active: true, from: currentX, to: -SLIDE_OFFSET, elapsed: 0 }
    }
  }, [isActive])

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
        group.visible = false
      }
    }
  })

  return (
    <group
      ref={groupRef}
      position={[initialActive ? 0 : SLIDE_OFFSET, 0, 0]}
      visible={initialActive}
    >
      {children}
    </group>
  )
}

/* ── Main component ──────────────────────────────── */
export default function CakeViewer3D() {
  const [active, setActive] = useState(0)

  /* Auto-switch every 15 seconds (resets on manual selection) */
  useEffect(() => {
    const timer = setTimeout(() => {
      setActive(prev => (prev + 1) % MODELS.length)
    }, 15000)
    return () => clearTimeout(timer)
  }, [active])

  return (
    <div className="cake3d">
      <div className="cake3d__canvas-wrap">
        <Canvas
          camera={{ position: [0, 1.1, 5], fov: 42 }}
          shadows
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={0.7} />
          <directionalLight position={[5, 8, 5]} intensity={1.5} castShadow />
          <pointLight position={[-4, 2, -4]} intensity={0.7} color="#f3c97a" />

          <Suspense fallback={<Loader />}>
            {MODELS.map((m, i) => (
              <SlideSlot key={m.id} isActive={active === i}>
                <GlbModel file={m.file} hide={m.hide} />
              </SlideSlot>
            ))}
            <ContactShadows
              position={[0, -1.6, 0]}
              opacity={0.3}
              scale={6}
              blur={2.5}
            />
            <Environment preset="city" />
          </Suspense>
        </Canvas>
      </div>

      {/* Model tabs */}
      <div className="cake3d__tabs">
        {MODELS.map(({ id, label, Icon }, i) => (
          <button
            key={id}
            className={`cake3d__tab${active === i ? ' is-active' : ''}`}
            onClick={() => setActive(i)}
          >
            <Icon size={16} />
            <span>{label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
