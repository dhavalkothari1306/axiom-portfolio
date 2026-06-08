'use client'

import { Canvas } from '@react-three/fiber'
import { HeroParticles } from '@/components/canvas/HeroParticles'

export default function HeroScene() {
  return (
    <Canvas
      aria-hidden="true"
      className="absolute inset-0"
      camera={{ position: [0, 0, 400], fov: 75, near: 1, far: 2000 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <HeroParticles />
    </Canvas>
  )
}
