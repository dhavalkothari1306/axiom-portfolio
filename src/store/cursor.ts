import { create } from 'zustand'
import type { CursorState, CursorStore } from '@/types'

export const useCursorStore = create<CursorStore>((set) => ({
  x: 0,
  y: 0,
  state: 'default',
  label: '',
  setPosition: (x: number, y: number) => set({ x, y }),
  setState: (state: CursorState, label = '') => set({ state, label }),
}))
