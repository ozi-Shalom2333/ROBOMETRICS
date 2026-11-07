import { useEffect } from 'react'

/**
 * Locks background scrolling while an overlay (mobile menu, lightbox) is open.
 * Restores the previous overflow value on cleanup.
 */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [locked])
}
