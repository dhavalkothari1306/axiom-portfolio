'use client'

import Lenis from 'lenis'
import { useEffect, type ReactNode } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { useScrollStore } from '@/store/scroll'

interface SmoothScrollProviderProps {
  children: ReactNode
}

interface LenisScrollEvent {
  scroll: number
  velocity: number
  direction: number
}

const SECTION_IDS = ['hero', 'manifesto', 'work', 'stack', 'skills', 'about', 'contact']

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const setScrollY = useScrollStore((state) => state.setScrollY)
  const setVelocity = useScrollStore((state) => state.setVelocity)
  const setDirection = useScrollStore((state) => state.setDirection)
  const setActiveSection = useScrollStore((state) => state.setActiveSection)

  useEffect(() => {
    let previousY = window.scrollY

    const updateActiveSection = (): void => {
      const current = SECTION_IDS.reduce((active, id) => {
        const element = document.getElementById(id)
        if (!element) {
          return active
        }

        const rect = element.getBoundingClientRect()
        return rect.top <= window.innerHeight * 0.45 ? id : active
      }, SECTION_IDS[0] ?? 'hero')

      setActiveSection(current)
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      const handleScroll = (): void => {
        const nextY = window.scrollY
        setScrollY(nextY)
        setVelocity(nextY - previousY)
        setDirection(nextY >= previousY ? 'down' : 'up')
        previousY = nextY
        updateActiveSection()
      }

      handleScroll()
      window.addEventListener('scroll', handleScroll, { passive: true })
      return () => window.removeEventListener('scroll', handleScroll)
    }

    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 0.9,
      smoothWheel: true,
    })

    lenis.on('scroll', ({ scroll, velocity, direction }: LenisScrollEvent) => {
      setScrollY(scroll)
      setVelocity(velocity)
      setDirection(direction >= 0 ? 'down' : 'up')
      updateActiveSection()
      ScrollTrigger.update()
    })

    const raf = (time: number): void => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [setActiveSection, setDirection, setScrollY, setVelocity])

  return children
}
