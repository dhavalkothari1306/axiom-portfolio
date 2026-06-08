'use client'

import type { MouseEventHandler, ReactNode } from 'react'
import { cn } from '@/utils/cn'
import { useMagnetic } from '@/hooks/useMagnetic'

interface MagneticButtonProps {
  children: ReactNode
  as?: 'a' | 'button'
  href?: string
  target?: string
  rel?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  className?: string
  ariaLabel?: string
  cursorLabel?: string
  onClick?: MouseEventHandler<HTMLButtonElement>
}

const baseClass =
  'focus-ring inline-flex min-h-12 items-center justify-center border border-signal px-6 py-3 font-mono text-[10px] uppercase tracking-widest text-signal transition-[transform,background-color,color,border-color] duration-300 hover:bg-signal hover:text-void disabled:pointer-events-none disabled:opacity-50'

export function MagneticButton({
  children,
  as = 'a',
  href,
  target,
  rel,
  type = 'button',
  disabled = false,
  className,
  ariaLabel,
  cursorLabel,
  onClick,
}: MagneticButtonProps) {
  const buttonRef = useMagnetic<HTMLButtonElement>()
  const anchorRef = useMagnetic<HTMLAnchorElement>()

  if (as === 'button') {
    return (
      <button
        ref={buttonRef}
        type={type}
        disabled={disabled}
        aria-label={ariaLabel}
        onClick={onClick}
        className={cn(baseClass, className)}
        data-cursor="hover"
        data-cursor-label={cursorLabel}
      >
        {children}
      </button>
    )
  }

  return (
    <a
      ref={anchorRef}
      href={href}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      className={cn(baseClass, className)}
      data-cursor="hover"
      data-cursor-label={cursorLabel}
    >
      {children}
    </a>
  )
}
