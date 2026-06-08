'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { Draggable } from '@/lib/gsap'
import type { Draggable as DraggableInstance } from 'gsap/Draggable'
import { PROJECTS } from '@/lib/projects'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { cn } from '@/utils/cn'

export function Work() {
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const dragRef = useRef<DraggableInstance[] | null>(null)
  const [activeIdx, setActiveIdx] = useState<number | null>(null)

  const prefersReduced = useMemo(() => {
    if (typeof window === 'undefined') {
      return true
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])

  useEffect(() => {
    if (prefersReduced) {
      return
    }

    const wrapper = wrapperRef.current
    const track = trackRef.current
    if (!wrapper || !track) {
      return
    }

    const create = (): void => {
      dragRef.current?.[0]?.kill()

      const maxX = -(track.scrollWidth - wrapper.clientWidth)
      dragRef.current = Draggable.create(track, {
        type: 'x',
        bounds: { minX: maxX, maxX: 0 },
        allowNativeTouchScrolling: true,
        inertia: false,
      })
    }

    create()
    window.addEventListener('resize', create)
    return () => {
      window.removeEventListener('resize', create)
      dragRef.current?.[0]?.kill()
    }
  }, [prefersReduced])

  return (
    <section id="work" className="section-base bg-void overflow-hidden" role="region" aria-label="Selected project work">
      <div className="mx-auto w-full max-w-[1300px]">
        <SectionLabel index="03" title="Selected Work" />

        <div className="mb-10 flex items-end justify-between gap-8">
          <div>
            <h2 className="font-display font-black text-t0 md:text-display-l">Things I&rsquo;ve shipped.</h2>
            <p className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-t1">
              Drag to explore case studies with real constraints, real outcomes, and sharp implementation details.
            </p>
          </div>
          <span className="hidden font-mono text-[10px] uppercase tracking-widest text-t2 md:block">Drag to explore →</span>
        </div>
      </div>

      <div ref={wrapperRef} className="px-6 md:px-10">
        <div
          ref={trackRef}
          className="flex gap-4 will-change-transform"
          style={{ width: `${Math.max(1, PROJECTS.length) * 55}vw` }}
          data-cursor="drag"
          data-cursor-label="DRAG"
          role="list"
          aria-label="Project track"
        >
          {PROJECTS.map((project, index) => (
            <ProjectTrackCard
              key={project.slug}
              project={project}
              index={index}
              isActive={activeIdx === index}
              onHover={() => setActiveIdx(index)}
              onLeave={() => setActiveIdx(null)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

interface ProjectTrackCardProps {
  project: (typeof PROJECTS)[number]
  index: number
  isActive: boolean
  onHover: () => void
  onLeave: () => void
}

function ProjectTrackCard({ project, index, isActive, onHover, onLeave }: ProjectTrackCardProps) {
  return (
    <Link
      href={`/work/${project.slug}`}
      role="listitem"
      className="group relative block flex-shrink-0 overflow-hidden border border-s2 transition-colors duration-500 hover:border-s3 focus:outline-none"
      style={{ width: '52vw', height: '55vh', background: project.color }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      data-cursor="hover"
      data-cursor-label="OPEN"
      aria-label={`Open case study: ${project.title}`}
    >
      <div
        className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ transform: isActive ? 'scale(1.02)' : 'scale(1.08)' }}
      >
        <svg className="absolute inset-0 h-full w-full opacity-20" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id={`g-${index}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={project.accentColor} stopOpacity="0.6" />
              <stop offset="100%" stopColor={project.accentColor} stopOpacity="0" />
            </radialGradient>
            <pattern id={`grid-${index}`} x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke={project.accentColor} strokeWidth="0.4" />
            </pattern>
          </defs>
          <rect width="800" height="500" fill={`url(#grid-${index})`} />
          <circle cx="400" cy="250" r="160" fill={`url(#g-${index})`} />
          <circle cx="400" cy="250" r="90" fill="none" stroke={project.accentColor} strokeWidth="1" opacity="0.4" />
        </svg>
      </div>

      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

      <div
        className="absolute bottom-0 left-0 right-0 z-20 p-7 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ transform: isActive ? 'translateY(0)' : 'translateY(8px)' }}
      >
        <div className="mb-2 font-mono text-[10px] uppercase tracking-widest" style={{ color: project.accentColor }}>
          {String(index + 1).padStart(2, '0')} · {project.year}
        </div>
        <h3 className="mb-1 font-display text-2xl font-bold tracking-tight text-t0">{project.title}</h3>
        <p className="mb-4 font-mono text-[11px] tracking-wide text-t1">{project.subtitle}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={cn(
                'border px-2 py-1 font-mono text-[9px] uppercase tracking-widest transition-all duration-300',
                isActive ? 'text-t0' : 'text-t2',
              )}
              style={{
                borderColor: isActive ? `${project.accentColor}66` : 'var(--surface-3)',
                color: isActive ? project.accentColor : undefined,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div
        className="absolute right-6 top-6 z-20 font-mono text-sm transition-all duration-300"
        style={{ color: isActive ? project.accentColor : 'rgba(255,255,255,0.2)' }}
        aria-hidden="true"
      >
        ↗
      </div>
    </Link>
  )
}
