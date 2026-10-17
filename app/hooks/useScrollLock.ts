'use client';
import { useEffect } from 'react';

/** Locks page scrolling while an overlay is open, restoring the previous value. */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const { style } = document.documentElement;
    const previous = style.overflow;
    style.overflow = 'hidden';
    return () => {
      style.overflow = previous;
    };
  }, [active]);
}
