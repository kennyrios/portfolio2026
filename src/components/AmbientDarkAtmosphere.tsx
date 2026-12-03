import React, { useRef, useMemo } from 'react';
import { useParallaxBackground } from '../hooks/useParallaxBackground';
import { BioluminescenceScrollCanvas } from './BioluminescenceScrollCanvas';
import { DeepSeaFogCanvas } from './DeepSeaFogCanvas';

export const AmbientDarkAtmosphere: React.FC = () => {
  const farLayerRef = useRef<HTMLDivElement>(null);
  const midLayerRef = useRef<HTMLDivElement>(null);
  const nearLayerRef = useRef<HTMLDivElement>(null);

  const layers = useMemo(
    () => [
      { ref: farLayerRef, speedY: 0.08, mouseStrength: 16 },
      { ref: midLayerRef, speedY: 0.18, mouseStrength: 24 },
      { ref: nearLayerRef, speedY: 0.34, mouseStrength: 38 },
    ],
    []
  );

  useParallaxBackground(layers);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* BASE LAYER 0: Deep volcanic obsidian wash harmonized with hero video */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 50% 24%, #18100a 0%, #0d0906 58%, #070503 100%)',
        }}
      />

      {/* FAR PARALLAX LAYER: Warm Ochre, Burnt Sienna & Smoked Umber Aurora Pools */}
      <div
        ref={farLayerRef}
        className="absolute inset-x-[-15%] top-[-10%] h-[165vh] w-[130vw] will-change-transform pointer-events-none"
      >
        {/* Burnt Sienna Ember Glow Top-Left */}
        <div
          className="absolute top-[6%] left-[8%] w-[52vw] h-[52vw] max-w-[680px] max-h-[680px] rounded-full blur-2xl opacity-[0.20]"
          style={{
            background: 'radial-gradient(circle at 40% 40%, #b5541c 0%, #3d1d0c 55%, transparent 78%)',
          }}
        />

        {/* Raw Ochre & Candlelight Gold Mid-Right */}
        <div
          className="absolute top-[34%] right-[6%] w-[48vw] h-[48vw] max-w-[620px] max-h-[620px] rounded-full blur-2xl opacity-[0.18]"
          style={{
            background: 'radial-gradient(circle at 50% 50%, #e09132 0%, #4d260f 52%, transparent 80%)',
          }}
        />

        {/* Smoked Bronze Twilight Bottom-Left */}
        <div
          className="absolute top-[66%] left-[16%] w-[44vw] h-[44vw] max-w-[580px] max-h-[580px] rounded-full blur-2xl opacity-[0.16]"
          style={{
            background: 'radial-gradient(circle at 45% 45%, #c46e22 0%, #2b1509 55%, transparent 78%)',
          }}
        />

        {/* Deep Terracotta Horizon Glow for Contact/Footer depth */}
        <div
          className="absolute top-[92%] right-[20%] w-[42vw] h-[42vw] max-w-[560px] max-h-[560px] rounded-full blur-2xl opacity-[0.16]"
          style={{
            background: 'radial-gradient(circle at 50% 50%, #9c4116 0%, #1c0f08 60%, transparent 80%)',
          }}
        />
      </div>

      {/* SECONDARY LAYER: Slow-Moving Dual-Stratum Volumetric Warm Perlin Smoke Fog */}
      <DeepSeaFogCanvas />

      {/* MID PARALLAX LAYER: Subtle Warm Atelier Drafting Grid & Faint Tech Geometry */}
      <div
        ref={midLayerRef}
        className="absolute inset-x-[-10%] top-[-10%] h-[150vh] w-[120vw] will-change-transform pointer-events-none"
      >
        <div
          className="absolute inset-0 opacity-[0.025] bg-[linear-gradient(to_right,#f0c27b0a_1px,transparent_1px),linear-gradient(to_bottom,#f0c27b0a_1px,transparent_1px)] bg-[size:5rem_5rem]"
          style={{
            maskImage: 'radial-gradient(ellipse 70% 65% at 50% 40%, #000 30%, transparent 90%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 65% at 50% 40%, #000 30%, transparent 90%)',
          }}
        />

        <div
          className="absolute inset-0 opacity-[0.09]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(240, 179, 81, 0.7) 1px, transparent 1px)',
            backgroundSize: '5rem 5rem',
            backgroundPosition: '0 0',
            maskImage: 'radial-gradient(ellipse 60% 60% at 50% 35%, #000 40%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse 60% 60% at 50% 35%, #000 40%, transparent 80%)',
          }}
        />

        {/* Minimalistic Ambient Glowing Coding Vector Marks */}
        <svg className="absolute top-[22%] left-[12%] w-10 h-10 text-[#f0b351] opacity-[0.12] icon-glow-ambient" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
        <svg className="absolute top-[48%] right-[14%] w-11 h-11 text-[#f0b351] opacity-[0.11] icon-glow-ambient" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" />
          <path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />
        </svg>
        <svg className="absolute top-[74%] left-[18%] w-9 h-9 text-[#f0b351] opacity-[0.11] icon-glow-ambient" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
      </div>

      {/* NEAR PARALLAX LAYER: Floating Candlelight Ember Motes */}
      <div
        ref={nearLayerRef}
        className="absolute inset-x-[-10%] top-[-5%] h-[140vh] w-[120vw] will-change-transform pointer-events-none"
      >
        <div className="absolute top-[18%] left-[25%] w-2.5 h-2.5 rounded-full bg-[#f0b351]/30 blur-[1px] shadow-[0_0_14px_3px_rgba(240,179,81,0.24)]" />
        <div className="absolute top-[32%] right-[28%] w-2 h-2 rounded-full bg-[#e09132]/25 blur-[1px] shadow-[0_0_12px_2px_rgba(224,145,50,0.22)]" />
        <div className="absolute top-[58%] left-[16%] w-2.5 h-2.5 rounded-full bg-[#d4822a]/25 blur-[1px] shadow-[0_0_16px_3px_rgba(212,130,42,0.2)]" />
        <div className="absolute top-[75%] right-[19%] w-2 h-2 rounded-full bg-[#f5d598]/25 blur-[1px] shadow-[0_0_12px_2px_rgba(245,213,152,0.22)]" />
      </div>

      {/* CONTINUOUS ANTIGRAVITY LUMINOUS PARTICLE & SCROLL FIELD */}
      <BioluminescenceScrollCanvas />

      {/* Warm Obsidian Vignette Rim for Framing Depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, transparent 62%, rgba(5, 3, 2, 0.52) 100%)',
        }}
      />
    </div>
  );
};
