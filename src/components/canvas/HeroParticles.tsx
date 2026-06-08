'use client'

import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useScrollStore } from '@/store/scroll'

// Raw shader imports (handled by raw-loader in next config)
import vertexShader from '@/shaders/particles.vert.glsl'
import fragmentShader from '@/shaders/particles.frag.glsl'

export function HeroParticles() {
  const ref = useRef<THREE.Points>(null)
  const { size } = useThree()

  const count = typeof window !== 'undefined' && window.innerWidth < 768 ? 600 : 3000

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(-9999, -9999) },
      uScrollProgress: { value: 0 },
    }),
    [],
  )

  const { positions, sizes, alphas } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const alphas = new Float32Array(count)

    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * size.width * 1.2
      positions[i * 3 + 1] = (Math.random() - 0.5) * size.height * 1.2
      positions[i * 3 + 2] = (Math.random() - 0.5) * 200
      sizes[i] = Math.random() * 2.5 + 0.5
      alphas[i] = Math.random() * 0.5 + 0.1
    }

    return { positions, sizes, alphas }
  }, [count, size.height, size.width])

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent): void => {
      uniforms.uMouse.value.set(
        (event.clientX / window.innerWidth - 0.5) * size.width,
        -(event.clientY / window.innerHeight - 0.5) * size.height,
      )
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [size.height, size.width, uniforms])

  useFrame(({ clock }) => {
    uniforms.uTime.value = clock.getElapsedTime()
    const denom = document.documentElement.scrollHeight - window.innerHeight
    uniforms.uScrollProgress.value = denom > 0 ? useScrollStore.getState().scrollY / denom : 0
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-aSize" count={count} array={sizes} itemSize={1} />
        <bufferAttribute attach="attributes-aAlpha" count={count} array={alphas} itemSize={1} />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
