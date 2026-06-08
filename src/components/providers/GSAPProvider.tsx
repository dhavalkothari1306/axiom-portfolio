'use client'

import { type ReactNode } from 'react'
import '@/lib/gsap'

interface GSAPProviderProps {
  children: ReactNode
}

export function GSAPProvider({ children }: GSAPProviderProps) {
  return children
}
