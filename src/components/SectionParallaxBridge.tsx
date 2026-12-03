import React, { useRef, useEffect } from 'react';
import { Code2, Braces, Terminal } from 'lucide-react';

export interface SectionParallaxBridgeProps {
  id?: string;
  glyph?: 'code' | 'braces' | 'terminal';
}

/**
 * Quiet scroll-driven gilded bronze hairline divider with a centered
 * minimalistic coding glyph. Zero filler marquee text.
 */
export const SectionParallaxBridge: React.FC<SectionParallaxBridgeProps> = ({
  id,
  glyph = 'code',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const runnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;

    const handleScroll = () => {
      if (!containerRef.current || !runnerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      if (rect.bottom >= -50 && rect.top <= windowHeight + 50) {
        const totalSpan = windowHeight + rect.height;
        const progress = Math.max(0, Math.min(1, (windowHeight - rect.top) / totalSpan));
        runnerRef.current.style.left = `${(progress * 92 + 4).toFixed(1)}%`;
      }
    };

    const throttledScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', throttledScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', throttledScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const GlyphIcon = glyph === 'braces' ? Braces : glyph === 'terminal' ? Terminal : Code2;

  return (
    <div
      ref={containerRef}
      id={id}
      className="relative w-full py-10 sm:py-12 overflow-hidden select-none pointer-events-none z-10"
      aria-hidden="true"
    >
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="relative w-full h-[1px] bg-gradient-to-r from-transparent via-[#e8b975]/25 to-transparent">
          <div
            ref={runnerRef}
            className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#f0b351] shadow-[0_0_10px_rgba(240,179,81,0.8)] will-change-[left]"
            style={{ left: '4%' }}
          />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-2.5 bg-[#0a0705]">
            <GlyphIcon className="w-3.5 h-3.5 stroke-[1.4] text-[#f0b351]/90 icon-glow" />
          </div>
        </div>
      </div>
    </div>
  );
};
