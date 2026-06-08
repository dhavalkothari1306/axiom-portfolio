'use client'

import { useMemo } from 'react'
import { OWNER } from '@/lib/projects'
import { cn } from '@/utils/cn'
import { useScrollStore } from '@/store/scroll'

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Stack' },
  { id: 'skills', label: 'Signal' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export function Nav() {
  const activeSection = useScrollStore((state) => state.activeSection)
  const links = useMemo(() => LINKS, [])

  const scrollToSection = (id: string): void => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.history.replaceState(null, '', `#${id}`)
    }
  }

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-s2/70 bg-void/75 px-4 py-3 backdrop-blur md:px-8">
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between gap-4" aria-label="Primary navigation">
        <button
          type="button"
          onClick={() => scrollToSection('hero')}
          className="focus-ring font-display text-sm font-black uppercase tracking-widest text-t0"
          data-cursor="hover"
          data-cursor-label="HOME"
        >
          {OWNER.initials}
        </button>
        <div className="flex items-center gap-1 sm:gap-2">
          {links.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollToSection(link.id)}
              className={cn(
                'focus-ring px-2 py-2 font-mono text-[10px] uppercase tracking-widest transition-colors sm:px-3',
                activeSection === link.id ? 'text-signal' : 'text-t1 hover:text-t0',
              )}
              data-cursor="hover"
              data-cursor-label={link.label}
            >
              {link.label}
            </button>
          ))}
        </div>
      </nav>
    </header>
  )
}
