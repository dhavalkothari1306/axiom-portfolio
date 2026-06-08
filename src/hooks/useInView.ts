'use client'

import { useEffect, useRef, useState, type RefObject } from 'react'

export function useInView<T extends Element>(
  options: IntersectionObserverInit = { threshold: 0.2 },
): { ref: RefObject<T>; inView: boolean } {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) {
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      setInView(Boolean(entry?.isIntersecting))
    }, options)

    observer.observe(element)
    return () => observer.disconnect()
  }, [options])

  return { ref, inView }
}
