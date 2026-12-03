import React from 'react';
import {
  SMOOTH_SINGLE_WAVE_FILL,
  SMOOTH_SINGLE_WAVE_EDGE,
} from './smoothWavePaths';

/**
 * SmoothWaveHorizon
 *
 * Sculpted Smoked Obsidian & Molten Bronze organic horizon bridging the opening
 * warm terracotta video banner seamlessly into the obsidian Hero overview below.
 */
export const SmoothWaveHorizon: React.FC = () => {
  return (
    <div
      className="absolute -top-12 sm:-top-16 md:-top-22 inset-x-0 h-32 sm:h-40 md:h-48 pointer-events-none z-30 overflow-hidden select-none"
      aria-hidden="true"
    >
      <style>{`
        @keyframes smoothWaveDrift {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes smoothWaveBreathing {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -3px, 0); }
        }
        .anim-smooth-wave-drift {
          animation: smoothWaveDrift 26s linear infinite;
          will-change: transform;
        }
        .anim-smooth-wave-breathing {
          animation: smoothWaveBreathing 9s ease-in-out infinite;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .anim-smooth-wave-drift,
          .anim-smooth-wave-breathing {
            animation: none !important;
          }
        }
      `}</style>

      {/* Deep Warm Ambient Shadow Casting onto Section 1 */}
      <div className="absolute inset-x-0 bottom-6 h-20 bg-gradient-to-t from-[#070504]/80 to-transparent blur-lg -z-10" />

      <div className="relative w-full h-full anim-smooth-wave-breathing">
        <svg
          viewBox="0 0 2880 220"
          preserveAspectRatio="none"
          className="w-[200%] h-full anim-smooth-wave-drift block"
        >
          <defs>
            <linearGradient id="atelierHorizonGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#140c07" stopOpacity="1" />
              <stop offset="28%" stopColor="#0f0906" stopOpacity="1" />
              <stop offset="56%" stopColor="#0b0705" stopOpacity="0.96" />
              <stop offset="78%" stopColor="#0a0705" stopOpacity="0.65" />
              <stop offset="94%" stopColor="#0a0705" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#0a0705" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="atelierBottomFadeMask" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="78%" stopColor="#ffffff" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>

            <mask id="atelierHorizonMask">
              <rect x="0" y="0" width="2880" height="220" fill="url(#atelierBottomFadeMask)" />
            </mask>

            <filter id="atelierWaveShadow" x="-5%" y="-15%" width="110%" height="135%">
              <feDropShadow
                dx="0"
                dy="4"
                stdDeviation="4"
                floodColor="#000000"
                floodOpacity="0.72"
              />
            </filter>
          </defs>

          <g filter="url(#atelierWaveShadow)">
            <path
              d={SMOOTH_SINGLE_WAVE_FILL}
              fill="url(#atelierHorizonGrad)"
              mask="url(#atelierHorizonMask)"
            />
          </g>

          {/* Subtle Gilded Bronze Hairline Rim along top curve */}
          <path
            d={SMOOTH_SINGLE_WAVE_EDGE}
            fill="none"
            stroke="#9c5b22"
            strokeWidth="1.25"
            strokeOpacity="0.45"
          />
        </svg>
      </div>

      {/* Smooth Bottom Obsidian Dissolution */}
      <div
        className="absolute inset-x-0 bottom-0 h-20 sm:h-28 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute inset-x-0 bottom-0 h-16 sm:h-24 bg-gradient-to-b from-[#0d0805]/65 via-[#0a0705]/25 to-transparent blur-md" />
      </div>
    </div>
  );
};

export const TornPaperHorizon = SmoothWaveHorizon;
export const OceanSurfaceWaves = SmoothWaveHorizon;
