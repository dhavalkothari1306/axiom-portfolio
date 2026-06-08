'use client'

import { Canvas } from '@react-three/fiber'
import { MiniMesh } from '@/components/canvas/MiniMesh'

interface ProjectSceneProps {
  accentColor: string
}

export default function ProjectScene({ accentColor }: ProjectSceneProps) {
  return (
    <div className="absolute inset-0 opacity-80">
      <Canvas
        aria-hidden="true"
        camera={{ position: [0, 0, 4], fov: 45 }}
        dpr={[1, 1.25]}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[2, 3, 4]} intensity={1.5} />
        <MiniMesh accentColor={accentColor} />
      </Canvas>
    </div>
  )
}
