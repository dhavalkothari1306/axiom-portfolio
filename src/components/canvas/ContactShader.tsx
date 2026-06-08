'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

function ContactPlane() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new THREE.Color('#00E5A0') },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform vec3 uColor;
          varying vec2 vUv;
          void main() {
            float scan = sin((vUv.y + uTime * 0.08) * 52.0) * 0.5 + 0.5;
            float grid = step(0.985, sin(vUv.x * 80.0)) + step(0.985, sin(vUv.y * 80.0));
            float alpha = 0.08 + scan * 0.12 + grid * 0.08;
            gl_FragColor = vec4(uColor, alpha);
          }
        `,
      }),
    [],
  )

  useEffect(() => () => material.dispose(), [material])

  useFrame(({ clock }) => {
    const timeUniform = material.uniforms.uTime
    if (timeUniform) {
      timeUniform.value = clock.elapsedTime
    }
  })

  return (
    <mesh material={material}>
      <planeGeometry args={[5, 5, 32, 32]} />
    </mesh>
  )
}

export default function ContactShader() {
  return (
    <Canvas
      aria-hidden="true"
      camera={{ position: [0, 0, 3.2], fov: 48 }}
      dpr={[1, 1.25]}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
    >
      <ContactPlane />
    </Canvas>
  )
}
