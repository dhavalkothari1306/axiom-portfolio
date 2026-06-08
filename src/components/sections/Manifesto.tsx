'use client'

import { motion } from 'framer-motion'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { revealContainer, revealItem } from '@/lib/animations'

const PRINCIPLES = [
  {
    title: 'Interfaces should explain themselves.',
    body: 'Motion, layout, and hierarchy are treated as product logic, not decoration.',
  },
  {
    title: 'Performance is a design material.',
    body: 'A smooth interface earns trust before a user reads a single line of copy.',
  },
  {
    title: 'Systems beat one-off screens.',
    body: 'Reusable primitives, typed data, and predictable states make ambitious UI easier to maintain.',
  },
  {
    title: 'The portfolio is the proof.',
    body: 'Every section demonstrates a frontend capability: animation, WebGL, forms, data modeling, and accessibility.',
  },
]

export function Manifesto() {
  return (
    <section id="manifesto" className="section-base bg-s0" role="region" aria-label="Engineering manifesto">
      <div className="relative z-10 mx-auto max-w-[1200px]">
        <SectionLabel index="01" title="Manifesto" />
        <motion.div
          variants={revealContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-120px' }}
          className="grid gap-4 md:grid-cols-2"
        >
          {PRINCIPLES.map((item) => (
            <motion.article key={item.title} variants={revealItem} className="border border-s2 bg-void p-6 md:p-8">
              <h2 className="font-display text-3xl font-black leading-tight text-t0">{item.title}</h2>
              <p className="mt-5 font-serif text-lg leading-relaxed text-t1">{item.body}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
