'use client'

import { useEffect, useState } from 'react'
import { clamp } from '@/utils/math'

export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = (): void => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const nextProgress = scrollable <= 0 ? 0 : window.scrollY / scrollable
      setProgress(clamp(nextProgress, 0, 1))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return progress
}
