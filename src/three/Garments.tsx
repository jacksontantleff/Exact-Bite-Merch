import { useMemo } from 'react'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import type { ProductId } from '../data/catalog'
import { makeFabricTexture, makeWordmarkTexture, markColor } from './textures'

function FabricMaterial({
  color,
  kind,
}: {
  color: string
  kind: 'fleece' | 'knit' | 'waffle'
}) {
  const bumpMap = useMemo(() => makeFabricTexture(kind), [kind])
  return (
    <meshPhysicalMaterial
      color={color}
      roughness={kind === 'fleece' ? 0.92 : 0.86}
      metalness={0.02}
      sheen={kind === 'fleece' ? 0.7 : 0.35}
      sheenRoughness={0.65}
      sheenColor={new THREE.Color(color).offsetHSL(0, 0, 0.08)}
      bumpMap={bumpMap}
      bumpScale={kind === 'waffle' ? 0.045 : kind === 'knit' ? 0.03 : 0.012}
    />
  )
}

function Wordmark({
  color,
  position,
  scale = 1,
  rotation = [0, 0, 0],
}: {
  color: string
  position: [number, number, number]
  scale?: number
  rotation?: [number, number, number]
}) {
  const map = useMemo(() => makeWordmarkTexture(markColor(color)), [color])
  return (
    <mesh position={position} rotation={rotation} scale={scale}>
      <planeGeometry args={[0.72, 0.13]} />
      <meshBasicMaterial map={map} transparent depthWrite={false} />
    </mesh>
  )
}

function Hoodie({ color }: { color: string }) {
  return (
    <group position={[0, -0.15, 0]}>
      <RoundedBox args={[1.42, 1.52, 0.7]} radius={0.08} smoothness={5} position={[0, 0.12, 0]} castShadow>
        <FabricMaterial color={color} kind="fleece" />
      </RoundedBox>
      <RoundedBox args={[1.28, 0.16, 0.66]} radius={0.04} smoothness={4} position={[0, -0.68, 0]} castShadow>
        <FabricMaterial color={color} kind="fleece" />
      </RoundedBox>
      <mesh position={[-0.92, 0.18, 0]} rotation={[0, 0, 0.42]} castShadow>
        <capsuleGeometry args={[0.22, 0.92, 8, 18]} />
        <FabricMaterial color={color} kind="fleece" />
      </mesh>
      <mesh position={[0.92, 0.18, 0]} rotation={[0, 0, -0.42]} castShadow>
        <capsuleGeometry args={[0.22, 0.92, 8, 18]} />
        <FabricMaterial color={color} kind="fleece" />
      </mesh>
      <mesh position={[-1.18, -0.38, 0]} rotation={[0, 0, 0.42]} castShadow>
        <cylinderGeometry args={[0.2, 0.22, 0.16, 20]} />
        <FabricMaterial color={color} kind="fleece" />
      </mesh>
      <mesh position={[1.18, -0.38, 0]} rotation={[0, 0, -0.42]} castShadow>
        <cylinderGeometry args={[0.2, 0.22, 0.16, 20]} />
        <FabricMaterial color={color} kind="fleece" />
      </mesh>
      <mesh position={[0, 0.92, -0.08]} rotation={[0.55, 0, 0]} castShadow>
        <sphereGeometry args={[0.46, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.7]} />
        <FabricMaterial color={color} kind="fleece" />
      </mesh>
      <mesh position={[0, 0.78, 0.18]} rotation={[1.15, 0, 0]}>
        <torusGeometry args={[0.28, 0.055, 12, 28, Math.PI]} />
        <FabricMaterial color={color} kind="fleece" />
      </mesh>
      <Wordmark color={color} position={[-0.28, 0.38, 0.36]} scale={0.72} />
    </group>
  )
}

function Pants({ color }: { color: string }) {
  return (
    <group position={[0, -0.05, 0]}>
      <mesh position={[0, 0.92, 0]} castShadow>
        <cylinderGeometry args={[0.52, 0.56, 0.22, 28]} />
        <FabricMaterial color={color} kind="fleece" />
      </mesh>
      <RoundedBox args={[0.92, 0.42, 0.58]} radius={0.08} smoothness={4} position={[0, 0.68, 0]} castShadow>
        <FabricMaterial color={color} kind="fleece" />
      </RoundedBox>
      <mesh position={[-0.28, -0.18, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.36, 1.7, 24]} />
        <FabricMaterial color={color} kind="fleece" />
      </mesh>
      <mesh position={[0.28, -0.18, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.36, 1.7, 24]} />
        <FabricMaterial color={color} kind="fleece" />
      </mesh>
      <mesh position={[-0.28, -1.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.34, 0.025, 10, 28]} />
        <FabricMaterial color={color} kind="fleece" />
      </mesh>
      <mesh position={[0.28, -1.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.34, 0.025, 10, 28]} />
        <FabricMaterial color={color} kind="fleece" />
      </mesh>
      <Wordmark color={color} position={[-0.28, 0.28, 0.32]} scale={0.42} />
    </group>
  )
}

function Sweater({ color }: { color: string }) {
  return (
    <group position={[0, -0.12, 0]}>
      <RoundedBox args={[1.38, 1.42, 0.66]} radius={0.08} smoothness={5} position={[0, 0.08, 0]} castShadow>
        <FabricMaterial color={color} kind="knit" />
      </RoundedBox>
      <mesh position={[0, -0.68, 0]} castShadow>
        <cylinderGeometry args={[0.62, 0.64, 0.16, 28]} />
        <FabricMaterial color={color} kind="knit" />
      </mesh>
      <mesh position={[0, 0.82, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.24, 0.055, 12, 28]} />
        <FabricMaterial color={color} kind="knit" />
      </mesh>
      <mesh position={[-0.9, 0.16, 0]} rotation={[0, 0, 0.38]} castShadow>
        <capsuleGeometry args={[0.2, 0.9, 8, 18]} />
        <FabricMaterial color={color} kind="knit" />
      </mesh>
      <mesh position={[0.9, 0.16, 0]} rotation={[0, 0, -0.38]} castShadow>
        <capsuleGeometry args={[0.2, 0.9, 8, 18]} />
        <FabricMaterial color={color} kind="knit" />
      </mesh>
      <mesh position={[-1.14, -0.38, 0]} rotation={[0, 0, 0.38]} castShadow>
        <cylinderGeometry args={[0.18, 0.2, 0.16, 18]} />
        <FabricMaterial color={color} kind="knit" />
      </mesh>
      <mesh position={[1.14, -0.38, 0]} rotation={[0, 0, -0.38]} castShadow>
        <cylinderGeometry args={[0.18, 0.2, 0.16, 18]} />
        <FabricMaterial color={color} kind="knit" />
      </mesh>
      <Wordmark color={color === '#F3EFE6' ? '#1B3B2B' : '#F3EFE6'} position={[-0.26, 0.34, 0.34]} scale={0.68} />
    </group>
  )
}

function Beanie({ color }: { color: string }) {
  const points = useMemo(() => {
    const profile: THREE.Vector2[] = []
    for (let i = 0; i <= 18; i += 1) {
      const t = i / 18
      const y = t * 1.15
      const radius = 0.62 * Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.92) + 0.08
      profile.push(new THREE.Vector2(Math.max(0.18, radius), y))
    }
    return profile
  }, [])

  return (
    <group position={[0, -0.35, 0]}>
      <mesh castShadow>
        <latheGeometry args={[points, 40]} />
        <FabricMaterial color={color} kind="waffle" />
      </mesh>
      <mesh position={[0, 0.16, 0]} castShadow>
        <cylinderGeometry args={[0.68, 0.7, 0.34, 36, 1, true]} />
        <FabricMaterial color={color} kind="waffle" />
      </mesh>
      <mesh position={[0, 0.33, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.68, 0.035, 10, 36]} />
        <FabricMaterial color={color} kind="waffle" />
      </mesh>
      <Wordmark color={color} position={[0, 0.16, 0.7]} scale={0.7} />
    </group>
  )
}

export function Garment({ productId, color }: { productId: ProductId; color: string }) {
  if (productId === 'hoodie') return <Hoodie color={color} />
  if (productId === 'pants') return <Pants color={color} />
  if (productId === 'sweater') return <Sweater color={color} />
  return <Beanie color={color} />
}
