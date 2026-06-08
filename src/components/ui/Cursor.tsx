'use client'

import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect } from 'react'
import { useCursorStore } from '@/store/cursor'

export function Cursor() {
  const x = useCursorStore((state) => state.x)
  const y = useCursorStore((state) => state.y)
  const state = useCursorStore((item) => item.state)
  const label = useCursorStore((item) => item.label)
  const cursorX = useMotionValue(0)
  const cursorY = useMotionValue(0)
  const springX = useSpring(cursorX, { stiffness: 520, damping: 42, mass: 0.6 })
  const springY = useSpring(cursorY, { stiffness: 520, damping: 42, mass: 0.6 })

  useEffect(() => {
    cursorX.set(x)
    cursorY.set(y)
  }, [cursorX, cursorY, x, y])

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-10 w-10 items-center justify-center rounded-full border border-signal/70 mix-blend-screen md:flex"
      style={{ x: springX, y: springY, translateX: '-50%', translateY: '-50%' }}
      animate={{
        scale: state === 'click' ? 0.72 : state === 'hover' || state === 'drag' ? 1.75 : state === 'text' ? 1.1 : 1,
        backgroundColor: state === 'hover' || state === 'drag' ? 'rgba(0,229,160,0.12)' : 'rgba(0,0,0,0)',
      }}
      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
    >
      {label ? <span className="font-mono text-[7px] uppercase tracking-widest text-signal">{label}</span> : null}
      <span className="absolute h-1.5 w-1.5 rounded-full bg-signal" />
    </motion.div>
  )
}
