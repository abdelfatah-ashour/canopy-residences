'use client';
import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import Lenis from 'lenis';
import { motionSeconds, prefersReducedMotion } from './motionTokens';

/**
 * Smooth anchor scrolling (Lenis) and the hero intro (GSAP).
 * Both are skipped entirely when the visitor prefers reduced motion.
 * The GSAP context is reverted on unmount so no inline styles linger.
 */
export function usePageMotion(scope: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const reduced = prefersReducedMotion();
    root.dataset.motion = reduced ? 'reduced' : 'full';
    if (reduced) {
      root.dataset.intro = 'done';
      return;
    }

    const lenis = new Lenis({ anchors: true, autoRaf: true });

    const slow = motionSeconds('--motion-duration-slow');
    const base = motionSeconds('--motion-duration-base');
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out', duration: base },
        onComplete: () => {
          root.dataset.intro = 'done';
        },
      });
      tl.from('[data-animate="headline-line"]', {
        yPercent: 105,
        duration: slow,
        stagger: 0.12,
      })
        .from('[data-animate="lede"]', { opacity: 0, y: 16 }, '-=0.5')
        .from(
          '[data-animate="ground"]',
          { scaleX: 0, transformOrigin: '0% 50%', duration: slow },
          0.1,
        )
        .from(
          '[data-animate="floor"]',
          { y: 48, opacity: 0, stagger: 0.13 },
          0.35,
        )
        .from(
          '[data-animate="post"]',
          { scaleY: 0, transformOrigin: '50% 100%', stagger: 0.06 },
          '-=0.35',
        )
        .from(
          '[data-animate="canopy"]',
          { scaleX: 0, transformOrigin: '0% 50%', duration: slow },
          '-=0.2',
        )
        .from(
          '[data-animate="slat"]',
          { opacity: 0, y: -10, stagger: 0.018, duration: base * 0.6 },
          '-=0.6',
        )
        .from(
          '[data-animate="light"]',
          { opacity: 0, stagger: { each: 0.04, from: 'random' } },
          '-=0.3',
        );
      root.dataset.intro = 'playing';
    }, scope);

    return () => {
      ctx.revert();
      lenis.destroy();
      root.dataset.intro = 'done';
    };
  }, [scope]);
}
