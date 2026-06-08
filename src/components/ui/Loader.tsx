'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'

interface LoaderProps {
  onComplete: () => void
}

export function Loader({ onComplete }: LoaderProps) {
  const completed = useRef(false)

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      if (!completed.current) {
        completed.current = true
        onComplete()
      }
    }, 1650)

    return () => window.clearTimeout(timeout)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[9997] grid place-items-center bg-void"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }}
    >
      <div className="w-[min(520px,80vw)]">
        <div className="mb-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-t2">
          <span>AXIOM boot</span>
          <span>portfolio runtime</span>
        </div>
        <div className="h-px w-full overflow-hidden bg-s2">
          <motion.div
            className="h-full bg-signal"
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
        <motion.div
          className="mt-6 font-display text-4xl font-black text-t0 md:text-display-m"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.65 }}
        >
          Dhaval Kothari
        </motion.div>
      </div>
    </motion.div>
  )
}
