'use client'

import { useEffect, useRef } from 'react'

export function useMagnetic<T extends HTMLElement>(strength = 0.24) {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) {
      return
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      return
    }

    const handlePointerMove = (event: PointerEvent): void => {
      const rect = element.getBoundingClientRect()
      const x = event.clientX - rect.left - rect.width / 2
      const y = event.clientY - rect.top - rect.height / 2
      element.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`
    }

    const handlePointerLeave = (): void => {
      element.style.transform = 'translate3d(0, 0, 0)'
    }

    element.addEventListener('pointermove', handlePointerMove)
    element.addEventListener('pointerleave', handlePointerLeave)

    return () => {
      element.removeEventListener('pointermove', handlePointerMove)
      element.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [strength])

  return ref
}
