/** Reads motion tokens from CSS custom properties so CSS and GSAP share one source. */
export function motionSeconds(token: string, fallbackMs = 600): number {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(token)
    .trim();
  const ms = raw.endsWith('ms')
    ? parseFloat(raw)
    : raw.endsWith('s')
      ? parseFloat(raw) * 1000
      : NaN;
  return (Number.isFinite(ms) ? ms : fallbackMs) / 1000;
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
