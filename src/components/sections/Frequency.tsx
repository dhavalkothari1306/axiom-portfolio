'use client'

import { useEffect, useRef } from 'react'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { SKILL_WAVES } from '@/lib/projects'

export function Frequency() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) {
      return
    }

    const context = canvas.getContext('2d')
    if (!context) {
      return
    }

    let frame = 0
    let animationId = 0

    const draw = (): void => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(rect.width * dpr))
      canvas.height = Math.max(1, Math.floor(rect.height * dpr))
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      context.clearRect(0, 0, rect.width, rect.height)
      context.fillStyle = '#050508'
      context.fillRect(0, 0, rect.width, rect.height)

      SKILL_WAVES.forEach((wave, waveIndex) => {
        const yBase = 52 + waveIndex * 42
        context.beginPath()
        context.strokeStyle = wave.color
        context.lineWidth = 1.5
        for (let x = 0; x <= rect.width; x += 8) {
          const normalized = x / rect.width
          const y =
            yBase +
            Math.sin(normalized * Math.PI * 2 * wave.frequency + wave.phase + frame * 0.018) *
              wave.amplitude *
              24
          if (x === 0) {
            context.moveTo(x, y)
          } else {
            context.lineTo(x, y)
          }
        }
        context.stroke()

        context.fillStyle = '#9898B0'
        context.font = '10px monospace'
        context.fillText(wave.label, 16, yBase - 16)
      })

      frame += 1
      animationId = window.requestAnimationFrame(draw)
    }

    draw()
    return () => window.cancelAnimationFrame(animationId)
  }, [])

  return (
    <section id="skills" className="section-base bg-void" role="region" aria-label="Skill frequency graph">
      <div className="mx-auto max-w-[1320px]">
        <SectionLabel index="04" title="Frequency" />
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <h2 className="font-display text-5xl font-black leading-none text-t0 md:text-display-l">Capability as signal.</h2>
            <p className="mt-5 font-serif text-lg leading-relaxed text-t1">
              The waveform maps current strengths and learning edges into a live visual system.
            </p>
          </div>
          <div className="border border-s2 bg-s0 p-3">
            <canvas ref={canvasRef} className="h-[420px] w-full" aria-label="Animated skill waveform" />
          </div>
        </div>
      </div>
    </section>
  )
}
