'use client'

import { motion } from 'framer-motion'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { OWNER } from '@/lib/projects'
import { revealContainer, revealItem } from '@/lib/animations'

const NOTES = [
  'Full-stack developer with a strong data science + CS foundation (IIT Madras BS + NIE CSE).',
  'Built & deployed production-style systems: APIs, dashboards, and containerized apps.',
  'Applied ML + GenAI: forecasting, anomaly detection, prompt engineering, structured outputs.',
]

const TIMELINE = [
  { year: 'Aug 2025', label: 'Interned at Adani Green Energy: shipped containerized apps and ML pipelines for forecasting/anomaly detection.' },
  { year: '2025 → 2026', label: 'Built full-stack + AI projects: CustomerIQ, FinGuard, AI SaaS analytics, AI Resume Analyzer, real-time Kanban.' },
  { year: 'Now', label: 'Deepening ML systems, backend engineering, and product-grade UI—shipping more end-to-end builds.' },
]

export function About() {
  return (
    <section id="about" className="section-base bg-s0" role="region" aria-label="About Dhaval Kothari">
      <div className="mx-auto max-w-[1200px]">
        <SectionLabel index="05" title="About" />
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <motion.div variants={revealContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-120px' }}>
            <motion.h2 variants={revealItem} className="font-display text-5xl font-black leading-none text-t0 md:text-display-l">
              Full-stack developer shipping AI/ML systems that people can actually use.
            </motion.h2>
            <motion.p variants={revealItem} className="mt-6 font-serif text-xl leading-relaxed text-t1">
              I am {OWNER.name} — building with Next.js/React on the frontend, Node/FastAPI on the backend, and
              applied ML + GenAI when it improves the product. I care about clean architecture, measurable outcomes,
              and interfaces that make complex systems understandable.
            </motion.p>
            <motion.div variants={revealItem} className="mt-8 grid gap-3">
              {NOTES.map((note) => (
                <div key={note} className="border-l border-signal bg-void px-5 py-4 font-serif text-t1">
                  {note}
                </div>
              ))}
            </motion.div>
          </motion.div>

          <div className="border border-s2 bg-void p-6">
            <div className="mb-6 font-mono text-[10px] uppercase tracking-widest text-signal">Timeline</div>
            <div className="grid gap-5">
              {TIMELINE.map((item) => (
                <div key={item.year} className="grid grid-cols-[70px_1fr] gap-4 border-b border-s2 pb-5 last:border-b-0 last:pb-0">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-t2">{item.year}</span>
                  <p className="font-serif leading-relaxed text-t1">{item.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                ['07+', 'Projects'],
                ['AI/ML', 'Focus'],
                ['Docker', 'Deploy'],
              ].map(([value, label]) => (
                <div key={label} className="border border-s2 bg-s0 p-4">
                  <div className="font-display text-2xl font-black text-t0">{value}</div>
                  <div className="mt-1 font-mono text-[9px] uppercase tracking-widest text-t2">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
