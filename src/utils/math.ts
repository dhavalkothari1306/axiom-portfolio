export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

export function lerp(start: number, end: number, amount: number): number {
  return start + (end - start) * amount
}

export function mapRange(value: number, inMin: number, inMax: number, outMin: number, outMax: number): number {
  if (inMin === inMax) {
    return outMin
  }

  const progress = (value - inMin) / (inMax - inMin)
  return outMin + (outMax - outMin) * progress
}
