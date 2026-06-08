'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { TECH_ITEMS } from '@/lib/projects'
import { cn } from '@/utils/cn'

function DemoPanel({ type }: { type: string }) {
  if (type === 'counter') {
    return <div className="font-mono text-5xl text-signal">60</div>
  }

  if (type === 'typewriter') {
    const typeLine = 'type PortfolioState = "loaded" | "shipping"'
    return <div className="font-mono text-sm text-t1">{typeLine}</div>
  }

  if (type === 'presence') {
    return (
      <motion.div
        className="h-16 w-16 border border-freq bg-freq/20"
        animate={{ rotate: [0, 12, 0], x: [0, 14, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      />
    )
  }

  if (type === 'shader') {
    return <div className="h-20 w-full animate-scan border border-s3 bg-[repeating-linear-gradient(0deg,rgba(139,127,255,0.18),rgba(139,127,255,0.18)_1px,transparent_1px,transparent_9px)]" />
  }

  if (type === 'canvas') {
    return <div className="h-20 w-full border border-s3 bg-[linear-gradient(90deg,rgba(0,229,160,0.1),rgba(139,127,255,0.16))]" />
  }

  return <div className="font-mono text-sm uppercase tracking-widest text-t2">production primitive</div>
}

export function Stack() {
  const [activeId, setActiveId] = useState(TECH_ITEMS[0]?.id ?? '')
  const active = useMemo(() => TECH_ITEMS.find((item) => item.id === activeId) ?? TECH_ITEMS[0], [activeId])

  return (
    <section id="stack" className="section-base bg-s0" role="region" aria-label="Technology stack">
      <div className="mx-auto max-w-[1320px]">
        <SectionLabel index="03" title="Stack" />
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="font-display text-5xl font-black leading-none text-t0 md:text-display-l">Tools with intent.</h2>
            <p className="mt-5 font-serif text-lg leading-relaxed text-t1">
              The stack is chosen for sharp interaction work: typed React, precise animation, fast styling, and selective WebGL.
            </p>
            <div className="mt-8 border border-s2 bg-void p-6">
              {active ? (
                <>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-signal">{active.level}</div>
                  <h3 className="mt-3 font-display text-3xl font-black text-t0">{active.name}</h3>
                  <p className="mt-4 font-serif leading-relaxed text-t1">{active.description}</p>
                  <div className="mt-8 min-h-24">
                    <DemoPanel type={active.demoType} />
                  </div>
                </>
              ) : null}
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {TECH_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={cn(
                  'focus-ring min-h-40 border p-5 text-left transition-colors',
                  activeId === item.id ? 'border-signal bg-signal/10' : 'border-s2 bg-void hover:border-s3',
                )}
                data-cursor="hover"
                data-cursor-label={item.name}
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-t2">{item.level}</span>
                  <span className="grid h-10 w-10 place-items-center border border-s3 font-mono text-[10px] text-signal">{item.icon}</span>
                </div>
                <h3 className="font-display text-2xl font-black text-t0">{item.name}</h3>
                <p className="mt-3 line-clamp-2 font-serif text-sm leading-relaxed text-t1">{item.description}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
