import { useEffect, useRef } from 'react';
import { useLenis } from '../context/LenisContext';

interface ScrollVelocitySkewOptions {
  /** Sensitivity multiplier for converting scroll velocity to skew degrees (default 0.032) */
  strength?: number;
  /** Maximum skew angle in degrees (default 1.7) */
  maxSkew?: number;
  /** Subtle vertical momentum translation multiplier (default 0.35) */
  shiftStrength?: number;
  /** Damping factor per frame (0.08 - 0.18, default 0.1) */
  damping?: number;
}

/**
 * useScrollVelocitySkew
 *
 * Daniel Ingrassia-inspired fluid scroll inertia hook.
 * Applies compositor-only GPU transforms (`translate3d` + `skewY`) reacting to
 * scroll velocity with smooth spring damping back to rest — zero React re-renders.
 */
export function useScrollVelocitySkew<T extends HTMLElement = HTMLDivElement>(
  options: ScrollVelocitySkewOptions = {}
) {
  const {
    strength = 0.032,
    maxSkew = 1.7,
    shiftStrength = 0.32,
    damping = 0.1,
  } = options;

  const ref = useRef<T | null>(null);
  const { lenis } = useLenis();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let targetVelocity = 0;
    let currentSkew = 0;
    let currentShift = 0;
    let lastScrollY = window.scrollY || 0;
    let rafId = 0;
    let isRunning = false;

    const startLoop = () => {
      if (isRunning) return;
      isRunning = true;
      rafId = requestAnimationFrame(tick);
    };

    const tick = () => {
      // Exponential spring damping toward target velocity
      const targetSkew = Math.max(-maxSkew, Math.min(maxSkew, targetVelocity * strength));
      const targetShift = Math.max(-14, Math.min(14, -targetVelocity * shiftStrength));

      currentSkew += (targetSkew - currentSkew) * damping;
      currentShift += (targetShift - currentShift) * damping;
      targetVelocity *= 0.86;

      if (Math.abs(currentSkew) < 0.01 && Math.abs(currentShift) < 0.05 && Math.abs(targetVelocity) < 0.05) {
        currentSkew = 0;
        currentShift = 0;
        el.style.transform = 'translate3d(0, 0, 0) skewY(0deg)';
        isRunning = false;
        return;
      }

      el.style.transform = `translate3d(0, ${currentShift.toFixed(2)}px, 0) skewY(${currentSkew.toFixed(3)}deg)`;
      rafId = requestAnimationFrame(tick);
    };

    const onLenisScroll = (e: any) => {
      if (typeof e?.velocity === 'number') {
        targetVelocity = e.velocity;
        startLoop();
      }
    };

    const onWindowScroll = () => {
      if (lenis) return;
      const nowY = window.scrollY || 0;
      targetVelocity = nowY - lastScrollY;
      lastScrollY = nowY;
      startLoop();
    };

    if (lenis) {
      lenis.on('scroll', onLenisScroll);
    }
    window.addEventListener('scroll', onWindowScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onWindowScroll);
      if (lenis) {
        lenis.off('scroll', onLenisScroll);
      }
      if (el) {
        el.style.transform = '';
      }
    };
  }, [lenis, strength, maxSkew, shiftStrength, damping]);

  return ref;
}
