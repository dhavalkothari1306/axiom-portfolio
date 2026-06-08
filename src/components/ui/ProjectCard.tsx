'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import type { Project } from '@/types'

const ProjectScene = dynamic(() => import('@/components/canvas/ProjectScene'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-s1" />,
})

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const style = { '--accent': project.accentColor } as CSSProperties

  return (
    <Link
      href={`/work/${project.slug}`}
      className="group focus-ring grid min-h-[460px] overflow-hidden border border-s2 bg-s0 md:grid-cols-[0.9fr_1.1fr]"
      style={style}
      data-cursor="hover"
      data-cursor-label="OPEN"
    >
      <div className="relative min-h-[260px] border-b border-s2 md:border-b-0 md:border-r">
        <Image
          src={project.coverImage}
          alt={`${project.title} visual preview`}
          fill
          className="object-cover opacity-80 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
          sizes="(max-width: 768px) 100vw, 42vw"
        />
        <div className="absolute inset-0 bg-void/35" />
        <ProjectScene accentColor={project.accentColor} />
      </div>
      <div className="flex flex-col justify-between gap-10 p-6 md:p-8">
        <div>
          <div className="mb-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-t2">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <span>{project.year}</span>
          </div>
          <h3 className="font-display text-4xl font-black text-t0 md:text-display-m">{project.title}</h3>
          <p className="mt-4 max-w-xl font-serif text-lg leading-relaxed text-t1">{project.subtitle}</p>
        </div>
        <div>
          <p className="mb-5 font-serif text-base leading-relaxed text-t1">{project.impact}</p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="border border-s3 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-t2">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}
