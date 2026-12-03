import React, { useEffect, useRef } from 'react';
import { useLenis } from '../context/LenisContext';

/**
 * OceanDepthMeter (Atelier Scroll Filament)
 *
 * Pure visual gilded vertical scroll progress rail pinned quietly on wide viewports.
 * Contains zero irrelevant depth/telemetry labels — strictly a refined bronze hairline
 * with a glowing ochre filament driven directly via GPU transforms.
 */
export const OceanDepthMeter: React.FC = () => {
  const fillRef = useRef<HTMLDivElement | null>(null);
  const { lenis } = useLenis();

  useEffect(() => {
    let rafId = 0;
    let currentProgress = 0;
    let targetProgress = 0;

    const computeTarget = (scrollPos?: number) => {
      const y = typeof scrollPos === 'number' ? scrollPos : window.scrollY || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetProgress = Math.max(0, Math.min(1, y / maxScroll));
    };

    const applyToDom = (p: number) => {
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${Math.max(0.04, p).toFixed(4)})`;
      }
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onWindowScroll = () => {
      computeTarget();
      if (prefersReducedMotion) {
        currentProgress = targetProgress;
        applyToDom(currentProgress);
      }
    };

    const onLenisScroll = (e: any) => {
      computeTarget(typeof e?.scroll === 'number' ? e.scroll : undefined);
    };

    window.addEventListener('scroll', onWindowScroll, { passive: true });
    window.addEventListener('resize', onWindowScroll, { passive: true });
    if (lenis) {
      lenis.on('scroll', onLenisScroll);
    }

    computeTarget();
    currentProgress = targetProgress;
    applyToDom(currentProgress);

    if (!prefersReducedMotion) {
      const tick = () => {
        if (!document.hidden && Math.abs(targetProgress - currentProgress) > 0.0004) {
          currentProgress += (targetProgress - currentProgress) * 0.14;
          applyToDom(currentProgress);
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onWindowScroll);
      window.removeEventListener('resize', onWindowScroll);
      if (lenis) {
        lenis.off('scroll', onLenisScroll);
      }
    };
  }, [lenis]);

  return (
    <div
      aria-hidden="true"
      className="fixed right-5 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-center pointer-events-none select-none"
    >
      <div className="relative w-px h-36 bg-[#e8b975]/15 overflow-hidden">
        <div
          ref={fillRef}
          className="absolute inset-x-0 top-0 h-full bg-gradient-to-b from-[#f0b351] to-[#c97420] origin-top will-change-transform shadow-[0_0_10px_rgba(240,179,81,0.7)]"
          style={{ transform: 'scaleY(0.04)' }}
        />
      </div>
    </div>
  );
};
