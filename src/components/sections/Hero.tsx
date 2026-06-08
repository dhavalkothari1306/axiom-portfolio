'use client'

import dynamic from 'next/dynamic'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { motion } from 'framer-motion'
import { gsap } from '@/lib/gsap'
import { OWNER } from '@/lib/projects'
import { MagneticButton } from '@/components/ui/MagneticButton'

const HeroScene = dynamic(() => import('@/components/canvas/HeroScene'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-void" />,
})

const METRICS = [
  { label: 'Role', value: 'Full-Stack' },
  { label: 'Focus', value: 'AI/ML + Product' },
  { label: 'Track', value: 'Data Science + CSE' },
]

export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (prefersReduced) {
        return
      }

      gsap.fromTo(
        '[data-hero-reveal]',
        { y: 42, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: 'power3.out', delay: 0.25 },
      )
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="hero"
      className="relative min-h-screen overflow-hidden bg-void px-6 pb-12 pt-32 md:px-10 md:pt-40"
      role="region"
      aria-label="Portfolio hero"
    >
      <div className="absolute inset-0">
        <HeroScene />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,8,0.92),rgba(5,5,8,0.42),rgba(5,5,8,0.78))]" />
      <div className="scanlines absolute inset-0 opacity-80" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-11rem)] max-w-[1440px] flex-col justify-between gap-16">
        <div>
          <motion.div
            data-hero-reveal
            className="mb-8 inline-flex items-center gap-3 border border-s2 bg-s0/70 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-t1 backdrop-blur"
          >
            <span className="h-2 w-2 rounded-full bg-signal animate-pulse-signal" />
            Available for internships & roles
          </motion.div>
          <h1
            data-hero-reveal
            className="max-w-6xl font-display text-6xl font-black leading-none text-t0 sm:text-7xl md:text-display-xl"
          >
            {OWNER.name}
          </h1>
          <p data-hero-reveal className="mt-8 max-w-2xl font-serif text-xl leading-relaxed text-t1 md:text-2xl">
            Full-Stack Developer (AI/ML) building production-grade web apps, APIs, and applied machine learning systems.
          </p>
          <div data-hero-reveal className="mt-10 flex flex-wrap gap-4">
            <MagneticButton href="#work" cursorLabel="WORK">
              View Work
            </MagneticButton>
            <MagneticButton
              href={`mailto:${OWNER.email}`}
              cursorLabel="EMAIL"
              className="border-s3 text-t1 hover:border-signal"
            >
              Contact
            </MagneticButton>
          </div>
        </div>

        <div data-hero-reveal className="grid gap-3 border-t border-s2 pt-6 sm:grid-cols-3">
          {METRICS.map((metric) => (
            <div key={metric.label} className="min-h-20 border border-s2 bg-s0/60 p-4 backdrop-blur">
              <div className="font-mono text-[10px] uppercase tracking-widest text-t2">{metric.label}</div>
              <div className="mt-2 font-display text-xl font-bold text-t0">{metric.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
