import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { OWNER, PROJECTS } from '@/lib/projects'

interface Props {
  params: { slug: string }
}

export function generateStaticParams(): Array<{ slug: string }> {
  return PROJECTS.map((project) => ({ slug: project.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const project = PROJECTS.find((item) => item.slug === params.slug)
  if (!project) {
    return {}
  }

  return {
    title: `${project.title} - ${OWNER.name}`,
    description: project.description,
  }
}

export default function ProjectPage({ params }: Props) {
  const project = PROJECTS.find((item) => item.slug === params.slug)
  if (!project) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-void pt-24">
      <section
        className="relative flex min-h-[62vh] items-end px-6 pb-16 md:px-10"
        style={{ background: project.color }}
        role="region"
        aria-label={`${project.title} case study hero`}
      >
        <div className="mx-auto w-full max-w-[1300px]">
          <Link
            href="/#work"
            className="focus-ring mb-10 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-t1 transition-colors hover:text-signal"
          >
            Back to Work
          </Link>
          <div className="mb-4 font-mono text-[10px] uppercase tracking-widest" style={{ color: project.accentColor }}>
            {project.year} / {project.tags.join(' / ')}
          </div>
          <h1 className="max-w-5xl font-display text-6xl font-black leading-none text-t0 md:text-display-l">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl font-serif text-xl leading-relaxed text-t1">{project.subtitle}</p>
        </div>
      </section>

      <section className="px-6 py-20 md:px-10" role="region" aria-label={`${project.title} project details`}>
        <div className="mx-auto max-w-[980px]">
          <Image
            src={project.coverImage}
            alt={`${project.title} cover image`}
            width={1200}
            height={800}
            className="mb-14 border border-s2 object-cover"
            priority
          />

          <div className="mb-12">
            <div className="mb-4 font-mono text-[10px] uppercase tracking-widest text-signal">Tech Stack</div>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span key={tech} className="border border-s3 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-t1">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-12">
            <div className="mb-4 font-mono text-[10px] uppercase tracking-widest text-signal">Overview</div>
            <p className="font-serif text-lg leading-relaxed text-t1">{project.description}</p>
          </div>

          <div className="mb-12 border border-s2 bg-s1 p-8">
            <div className="mb-3 font-mono text-[10px] uppercase tracking-widest text-signal">Impact</div>
            <p className="font-serif text-xl leading-relaxed text-t0">{project.impact}</p>
          </div>

          <div className="mb-12">
            <div className="mb-4 font-mono text-[10px] uppercase tracking-widest text-signal">Technical Challenge</div>
            <p className="font-serif text-lg leading-relaxed text-t1">{project.challenge}</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {project.images.map((image) => (
              <Image
                key={image}
                src={image}
                alt={`${project.title} supporting visual`}
                width={1200}
                height={800}
                className="border border-s2 object-cover"
              />
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4 border-t border-s2 pt-8">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring border border-signal px-6 py-3 font-mono text-[10px] uppercase tracking-widest text-signal transition-all duration-300 hover:bg-signal hover:text-void"
            >
              Live / Repo
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring border border-s3 px-6 py-3 font-mono text-[10px] uppercase tracking-widest text-t2 transition-all duration-300 hover:border-t1 hover:text-t0"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
