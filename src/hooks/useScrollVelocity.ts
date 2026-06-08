import { useScrollStore } from '@/store/scroll'

export function useScrollVelocity(): number {
  return useScrollStore((state) => state.velocity)
}
