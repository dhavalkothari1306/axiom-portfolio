'use client'

import { useEffect } from 'react'
import SplitType from 'split-type'

export function useSplitText(
  element: React.RefObject<HTMLElement>,
  types: 'lines' | 'words' | 'chars' | 'lines,words' | 'words,chars' | 'lines,words,chars' = 'lines,words',
): void {
  useEffect(() => {
    if (!element.current) {
      return
    }

    const split = new SplitType(element.current, { types })
    return () => split.revert()
  }, [element, types])
}
