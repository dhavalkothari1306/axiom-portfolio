'use client'

import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

interface MiniMeshProps {
  accentColor: string
}

export function MiniMesh({ accentColor }: MiniMeshProps) {
  const ref = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (!ref.current) {
      return
    }

    ref.current.rotation.x = clock.elapsedTime * 0.35
    ref.current.rotation.y = clock.elapsedTime * 0.55
  })

  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1.18, 1]} />
      <meshStandardMaterial color={accentColor} roughness={0.45} metalness={0.35} wireframe />
    </mesh>
  )
}
