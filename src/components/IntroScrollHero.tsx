import React, { useEffect, useRef } from 'react';
import { KennyLogo } from './KennyLogo';
import { ArrowDown, Terminal } from 'lucide-react';
import { useSectionParallax } from '../hooks/useSectionParallax';
import bgSunUrl from '../assets/bg_sun.jpeg';
import heroVideoUrl from '../assets/kenny-animation.mp4';

const HERO_BANNER_VIDEO_SRC = heroVideoUrl;

interface IntroScrollHeroProps {
  onScrollDown: () => void;
}

export const IntroScrollHero: React.FC<IntroScrollHeroProps> = ({ onScrollDown }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const bgImageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const sunGlowRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const logoWrapperRef = useRef<HTMLDivElement | null>(null);
  const scrimRef = useRef<HTMLDivElement | null>(null);

  const bgParallaxRef = useSectionParallax<HTMLDivElement>({
    speedY: 0.12,
    scaleDelta: 0.02,
    maxTranslateY: 48,
  });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }, []);

  useEffect(() => {
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let rafId: number;

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      targetMouseX = (e.clientX / innerWidth - 0.5) * 10;
      targetMouseY = (e.clientY / innerHeight - 0.5) * 8;
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      const maxScroll = window.innerHeight || 800;

      if (currentY > maxScroll * 1.15) {
        if (containerRef.current && containerRef.current.style.visibility !== 'hidden') {
          containerRef.current.style.visibility = 'hidden';
        }
        return;
      }

      if (containerRef.current && containerRef.current.style.visibility === 'hidden') {
        containerRef.current.style.visibility = 'visible';
      }

      const progress = Math.min(1, Math.max(0, currentY / maxScroll));

      if (contentRef.current) {
        const translateY = progress * -80;
        const opacity = Math.max(0, 1 - Math.pow(progress, 1.6));
        contentRef.current.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
        contentRef.current.style.opacity = opacity.toFixed(3);
        contentRef.current.style.pointerEvents = progress >= 0.85 ? 'none' : 'auto';
      }

      if (logoWrapperRef.current) {
        const scale = 1 - progress * 0.22;
        logoWrapperRef.current.style.transform = `scale(${scale.toFixed(3)})`;
      }

      if (scrimRef.current) {
        scrimRef.current.style.opacity = (progress * 0.78).toFixed(3);
      }
    };

    let isMouseMoving = false;
    let mouseTimeout: any;

    const onMove = (e: MouseEvent) => {
      handleMouseMove(e);
      if (!isMouseMoving) {
        isMouseMoving = true;
        updateMouseMotion();
      }
      clearTimeout(mouseTimeout);
      mouseTimeout = setTimeout(() => {
        isMouseMoving = false;
      }, 500);
    };

    const updateMouseMotion = () => {
      mouseX += (targetMouseX - mouseX) * 0.12;
      mouseY += (targetMouseY - mouseY) * 0.12;

      if (bgImageRef.current) {
        bgImageRef.current.style.transform = `translate3d(${mouseX.toFixed(2)}px, ${mouseY.toFixed(2)}px, 0)`;
      }

      if (sunGlowRef.current) {
        sunGlowRef.current.style.transform = `translate3d(${(mouseX * 1.4).toFixed(2)}px, ${(mouseY * 1.2).toFixed(2)}px, 0)`;
      }

      if (isMouseMoving || Math.abs(targetMouseX - mouseX) > 0.05 || Math.abs(targetMouseY - mouseY) > 0.05) {
        rafId = requestAnimationFrame(updateMouseMotion);
      } else {
        isMouseMoving = false;
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    handleScroll();

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId);
      clearTimeout(mouseTimeout);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden select-none z-10 bg-[#0a0705]"
    >
      {/* Full-Bleed Looping Hero Banner Background Video */}
      <div
        className="absolute inset-[-4%] pointer-events-none select-none -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div
          ref={bgParallaxRef}
          className="w-full h-full will-change-transform"
        >
          <div
            ref={bgImageRef}
            className="w-full h-full will-change-transform"
          >
            <video
              ref={videoRef}
              src={HERO_BANNER_VIDEO_SRC}
              poster={bgSunUrl}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-hidden="true"
              className="w-full h-full object-cover object-center opacity-100 scale-[1.01]"
            />
          </div>
        </div>

        {/* Subtle Warm Ochre Atmospheric Glow */}
        <div
          ref={sunGlowRef}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[440px] bg-gradient-to-b from-[#e09132]/14 via-[#9c4116]/8 to-transparent blur-3xl pointer-events-none mix-blend-screen will-change-transform"
        />

        {/* Soft top gradient blending with Navigation */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0a0705]/85 via-[#0a0705]/35 to-transparent" />

        {/* Bottom seamless dissolution into Smoked Obsidian Horizon */}
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0a0705] via-[#0a0705]/65 to-transparent" />

        {/* Measured radial scrim centered behind typography preserving animated character visibility */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 52% 48% at 50% 50%, rgba(10, 7, 5, 0.56) 0%, rgba(10, 7, 5, 0.24) 62%, rgba(10, 7, 5, 0.08) 100%)',
          }}
        />

        {/* Parallax Overlap Receding Obsidian Scrim */}
        <div
          ref={scrimRef}
          className="absolute inset-0 bg-[#0a0705] pointer-events-none will-change-[opacity]"
          style={{ opacity: 0 }}
        />
      </div>

      {/* Main Foreground Editorial Lockup */}
      <div
        ref={contentRef}
        className="relative flex flex-col items-center text-center space-y-7 z-10 will-change-transform"
      >
        <p className="inline-flex items-center gap-2 text-xs tracking-[0.24em] uppercase text-[#e8b975] drop-shadow-md">
          <Terminal className="w-3.5 h-3.5 stroke-[1.5] text-[#f0b351] icon-glow" />
          <span>Kenny Rios · Calgary, Canada</span>
        </p>

        <div
          ref={logoWrapperRef}
          className="relative will-change-transform"
        >
          <div className="absolute -inset-8 rounded-3xl bg-[#0a0705]/45 blur-2xl -z-10" />

          <KennyLogo
            className="w-60 sm:w-76 md:w-92 h-auto drop-shadow-[0_20px_45px_rgba(0,0,0,0.75)]"
            fillColor="#f5efe6"
            accentColor="#e09132"
          />

          <div
            className="absolute -inset-10 rounded-full bg-[#e09132]/14 blur-3xl -z-10 pointer-events-none"
          />
        </div>

        <p className="text-2xl sm:text-3xl font-display italic font-normal text-[#f5efe6] tracking-normal drop-shadow-md">
          Full-Stack Developer & Solutions Architect
        </p>

        <button
          type="button"
          onClick={onScrollDown}
          className="pointer-events-auto mt-2 inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#f5efe6] hover:bg-[#f0b351] text-[#0a0705] text-xs font-semibold tracking-wide transition-all shadow-[0_12px_30px_rgba(0,0,0,0.45)] cursor-pointer group hover:scale-[1.02] whitespace-nowrap"
        >
          <span>Enter Portfolio</span>
          <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform text-[#0a0705]" />
        </button>
      </div>
    </div>
  );
};
