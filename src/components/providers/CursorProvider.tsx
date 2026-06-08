'use client'

import { useEffect, type ReactNode } from 'react'
import type { CursorState } from '@/types'
import { useCursorStore } from '@/store/cursor'
import { Cursor } from '@/components/ui/Cursor'

interface CursorProviderProps {
  children: ReactNode
}

const VALID_STATES: CursorState[] = ['default', 'hover', 'drag', 'click', 'text']

function resolveCursorState(target: EventTarget | null): { state: CursorState; label: string } {
  if (!(target instanceof HTMLElement)) {
    return { state: 'default', label: '' }
  }

  const element = target.closest<HTMLElement>('[data-cursor], a, button, input, textarea, select, [role="button"]')
  if (!element) {
    return { state: 'default', label: '' }
  }

  const requested = element.dataset.cursor
  const state = requested && VALID_STATES.includes(requested as CursorState) ? (requested as CursorState) : 'hover'
  return { state, label: element.dataset.cursorLabel ?? '' }
}

export function CursorProvider({ children }: CursorProviderProps) {
  const setPosition = useCursorStore((state) => state.setPosition)
  const setState = useCursorStore((state) => state.setState)

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent): void => {
      setPosition(event.clientX, event.clientY)
      const next = resolveCursorState(event.target)
      setState(next.state, next.label)
    }

    const handlePointerDown = (): void => setState('click')
    const handlePointerUp = (event: PointerEvent): void => {
      const next = resolveCursorState(event.target)
      setState(next.state, next.label)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('pointerup', handlePointerUp)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointerup', handlePointerUp)
    }
  }, [setPosition, setState])

  return (
    <>
      {children}
      <Cursor />
    </>
  )
}
