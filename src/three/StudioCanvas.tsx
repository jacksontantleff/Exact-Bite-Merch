import { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import type { Group, PerspectiveCamera, Vector3 } from 'three'
import type { ProductId } from '../data/catalog'

type StudioControls = {
  target: Vector3
  update: () => void
}
import { Garment } from './Garments'

const GARMENT_WIDTH = 3.25
const GARMENT_HEIGHT = 2.7

function Turntable({
  productId,
  color,
  spinKey,
}: {
  productId: ProductId
  color: string
  spinKey: string
}) {
  const group = useRef<Group>(null)
  const intro = useRef(0)

  useEffect(() => {
    intro.current = 0
  }, [spinKey])

  useFrame((_, delta) => {
    if (!group.current) return
    intro.current = Math.min(1, intro.current + delta * 1.4)
    group.current.position.y = Math.sin(performance.now() / 1400) * 0.025
    const scale = 0.94 + intro.current * 0.06
    group.current.scale.setScalar(scale)
  })

  return (
    <group ref={group} key={spinKey}>
      <Garment productId={productId} color={color} />
    </group>
  )
}

function FrameCamera({ compact }: { compact: boolean }) {
  const camera = useThree((state) => state.camera) as PerspectiveCamera
  const size = useThree((state) => state.size)
  const controls = useThree((state) => state.controls) as StudioControls | null

  useLayoutEffect(() => {
    const aspect = size.width / Math.max(size.height, 1)
    const fov = compact ? 34 : 30
    const vFov = (fov * Math.PI) / 180
    const distanceForHeight = GARMENT_HEIGHT / 2 / Math.tan(vFov / 2)
    const distanceForWidth = GARMENT_WIDTH / 2 / Math.tan(vFov / 2) / Math.max(aspect, 0.45)
    const distance = Math.max(distanceForHeight, distanceForWidth) * 1.16

    camera.fov = fov
    camera.near = 0.1
    camera.far = 40
    camera.position.set(0, 0.06, distance)
    camera.lookAt(0, 0.02, 0)
    camera.updateProjectionMatrix()

    if (controls) {
      controls.target.set(0, 0.02, 0)
      controls.update()
    }
  }, [camera, compact, controls, size.height, size.width])

  return null
}

export function StudioCanvas({
  productId,
  color,
}: {
  productId: ProductId
  color: string
}) {
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    const update = () => setCompact(window.innerWidth < 700)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <Canvas
      shadows="basic"
      camera={{ position: [0, 0.06, compact ? 6.4 : 5.6], fov: compact ? 34 : 30 }}
      dpr={[1, compact ? 1.5 : 1.75]}
      gl={{ antialias: true, alpha: true }}
      style={{ touchAction: 'none' }}
    >
      <color attach="background" args={['#ffffff']} />
      <ambientLight intensity={0.72} />
      <directionalLight
        position={[3.2, 5.4, 4]}
        intensity={1.55}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-3.4, 2.2, -2]} intensity={0.45} />
      <spotLight position={[0, 4.5, 2]} intensity={0.35} angle={0.5} penumbra={0.8} />
      <Suspense fallback={null}>
        <Turntable productId={productId} color={color} spinKey={`${productId}-${color}`} />
        <ContactShadows position={[0, -1.28, 0]} opacity={0.28} scale={8} blur={2.4} far={3.2} />
      </Suspense>
      <FrameCamera compact={compact} />
      <OrbitControls
        makeDefault
        enablePan={false}
        enableZoom={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={compact ? 0.85 : 0.7}
        minPolarAngle={Math.PI / 2.7}
        maxPolarAngle={Math.PI / 1.9}
        autoRotate
        autoRotateSpeed={0.45}
      />
    </Canvas>
  )
}
