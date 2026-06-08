export interface Project {
  slug: string
  title: string
  subtitle: string
  description: string
  year: string
  tags: string[]
  tech: string[]
  liveUrl: string
  githubUrl: string
  impact: string
  challenge: string
  color: string
  accentColor: string
  coverImage: string
  images: string[]
}

export interface TechItem {
  id: string
  name: string
  icon: string
  description: string
  demoType: 'counter' | 'typewriter' | 'canvas' | 'presence' | 'shader' | 'static'
  level: 'core' | 'advanced' | 'learning'
}

export interface SkillWave {
  id: string
  label: string
  amplitude: number
  frequency: number
  phase: number
  color: string
  group: 'core' | 'framework' | 'tooling' | 'learning'
}

export type CursorState = 'default' | 'hover' | 'drag' | 'click' | 'text'

export interface CursorStore {
  x: number
  y: number
  state: CursorState
  label: string
  setPosition: (x: number, y: number) => void
  setState: (state: CursorState, label?: string) => void
}

export interface ScrollStore {
  scrollY: number
  velocity: number
  direction: 'up' | 'down'
  activeSection: string
  setScrollY: (y: number) => void
  setVelocity: (v: number) => void
  setDirection: (d: 'up' | 'down') => void
  setActiveSection: (s: string) => void
}

export interface ContactFormData {
  name: string
  email: string
  message: string
}
