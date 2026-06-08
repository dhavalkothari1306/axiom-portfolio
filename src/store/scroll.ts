import { create } from 'zustand'
import type { ScrollStore } from '@/types'

export const useScrollStore = create<ScrollStore>((set) => ({
  scrollY: 0,
  velocity: 0,
  direction: 'down',
  activeSection: 'home',
  setScrollY: (scrollY: number) => set({ scrollY }),
  setVelocity: (velocity: number) => set({ velocity }),
  setDirection: (direction: 'up' | 'down') => set({ direction }),
  setActiveSection: (activeSection: string) => set({ activeSection }),
}))
