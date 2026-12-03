import React, { useEffect, useRef } from 'react';
import { useLenis } from '../context/LenisContext';

/**
 * 2D Perlin / Gradient Value Noise helper for generating organic, tileable deep-sea smoke sprites
 * Pre-baked once on mount into lightweight offscreen canvases so the 60fps animation loop
 * only performs GPU-friendly drawImage blits with zero per-frame pixel manipulation or CSS blur lag.
 */
const createPermutationTable = (seed: number): Uint8Array => {
  const p = new Uint8Array(512);
  const perm = new Uint8Array(256);
  for (let i = 0; i < 256; i++) perm[i] = i;

  // Deterministic Mulberry32 PRNG
  let s = seed >>> 0;
  for (let i = 255; i > 0; i--) {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    const r = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    const j = Math.floor(r * (i + 1));
    const tmp = perm[i];
    perm[i] = perm[j];
    perm[j] = tmp;
  }

  for (let i = 0; i < 512; i++) {
    p[i] = perm[i & 255];
  }
  return p;
};

const fade = (t: number): number => t * t * t * (t * (t * 6 - 15) + 10);
const lerp = (a: number, b: number, t: number): number => a + t * (b - a);

const grad2D = (hash: number, x: number, y: number): number => {
  switch (hash & 7) {
    case 0: return x + y;
    case 1: return -x + y;
    case 2: return x - y;
    case 3: return -x - y;
    case 4: return x;
    case 5: return -x;
    case 6: return y;
    default: return -y;
  }
};

const perlin2D = (x: number, y: number, perm: Uint8Array): number => {
  const xi = Math.floor(x) & 255;
  const yi = Math.floor(y) & 255;
  const xf = x - Math.floor(x);
  const yf = y - Math.floor(y);

  const u = fade(xf);
  const v = fade(yf);

  const aa = perm[perm[xi] + yi];
  const ab = perm[perm[xi] + yi + 1];
  const ba = perm[perm[xi + 1] + yi];
  const bb = perm[perm[xi + 1] + yi + 1];

  const x1 = lerp(grad2D(aa, xf, yf), grad2D(ba, xf - 1, yf), u);
  const x2 = lerp(grad2D(ab, xf, yf - 1), grad2D(bb, xf - 1, yf - 1), u);

  return (lerp(x1, x2, v) + 1) * 0.5;
};

// Multi-octave Fractal Brownian Motion (fBm) for realistic wispy underwater fog
const fbm2D = (x: number, y: number, perm: Uint8Array, octaves: number): number => {
  let value = 0;
  let amplitude = 0.5;
  let frequency = 1.0;
  let maxAmp = 0;

  for (let i = 0; i < octaves; i++) {
    value += perlin2D(x * frequency, y * frequency, perm) * amplitude;
    maxAmp += amplitude;
    frequency *= 2.04;
    amplitude *= 0.5;
  }
  return value / maxAmp;
};

interface FogColorStop {
  r: number;
  g: number;
  b: number;
}

const createPerlinSmokeSprite = (
  size: number,
  seed: number,
  innerColor: FogColorStop,
  outerColor: FogColorStop,
  scale: number
): HTMLCanvasElement => {
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const sCtx = sprite.getContext('2d');
  if (!sCtx) return sprite;

  const imgData = sCtx.createImageData(size, size);
  const data = imgData.data;
  const perm = createPermutationTable(seed);
  const half = size * 0.5;

  for (let y = 0; y < size; y++) {
    const dy = (y - half) / half;
    for (let x = 0; x < size; x++) {
      const dx = (x - half) / half;
      const dist = Math.sqrt(dx * dx + dy * dy);

      const idx = (y * size + x) * 4;
      if (dist >= 1.0) {
        data[idx + 3] = 0;
        continue;
      }

      // Smooth cubic feathered radial mask so edges dissolve completely invisibly
      const edgeMask = Math.pow(1 - dist, 2.25);

      // Domain-warped fBm for organic underwater current wisps
      const nx = (x / size) * scale;
      const ny = (y / size) * scale;
      const warpX = fbm2D(nx + 4.3, ny + 1.7, perm, 3) * 0.75;
      const warpY = fbm2D(nx + 8.1, ny + 5.2, perm, 3) * 0.75;
      const density = fbm2D(nx + warpX, ny + warpY, perm, 4);

      // Contrast shaping for soft billowing smoke pockets
      const shaped = Math.max(0, Math.min(1, (density - 0.24) * 1.55));
      const alpha = shaped * edgeMask;

      const colorMix = Math.min(1, dist * 0.9 + (1 - shaped) * 0.35);
      data[idx] = Math.round(lerp(innerColor.r, outerColor.r, colorMix));
      data[idx + 1] = Math.round(lerp(innerColor.g, outerColor.g, colorMix));
      data[idx + 2] = Math.round(lerp(innerColor.b, outerColor.b, colorMix));
      data[idx + 3] = Math.round(alpha * 255);
    }
  }

  sCtx.putImageData(imgData, 0, 0);
  return sprite;
};

interface FogCloud {
  stratum: 'far' | 'mid';
  spriteIdx: number;
  baseX: number; // normalized 0..1 across viewport width
  baseY: number; // normalized 0..1.6 across virtual wrap height
  widthScale: number;
  heightScale: number;
  parallaxSpeed: number; // Differential scroll parallax contrast
  driftSpeedX: number;
  swellPeriod: number;
  swellPhase: number;
  rotation: number;
  rotationSpeed: number;
  baseAlpha: number;
}

/**
 * DeepSeaFogCanvas
 *
 * Secondary atmospheric layer inside AmbientDarkAtmosphere rendering dual-stratum
 * organic Perlin noise smoke overlays with subtle bioluminescent cyan & turquoise glazes.
 *
 * - Far Stratum: Slow-moving abyssal ghost fog (0.05x scroll parallax)
 * - Mid Stratum: Faster billowing thermocline mist tendrils (0.18x scroll parallax)
 * - Reacts smoothly to scroll velocity with volumetric swell & subtle hydrodynamic elongation
 */
export const DeepSeaFogCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { lenis } = useLenis();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    // Lower internal pixel density for soft volumetric fog saves GPU fillrate while remaining silky
    const renderScale = 0.65;

    const resize = () => {
      if (!canvas) return;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * renderScale));
      canvas.height = Math.max(1, Math.floor(height * renderScale));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(renderScale, 0, 0, renderScale, 0, 0);
    };

    resize();

    // Pre-bake 4 distinct organic Perlin noise smoke sprites:
    // 0, 1 -> Far Stratum (deep burnt sienna & smoked terracotta banks)
    // 2, 3 -> Mid Stratum (warm raw ochre & candlelight gold wisps)
    const sprites: HTMLCanvasElement[] = [
      createPerlinSmokeSprite(
        192,
        104729,
        { r: 178, g: 82, b: 30 },  // Burnt Sienna Glow
        { r: 58, g: 26, b: 12 },   // Smoked Umber Shadow
        3.4
      ),
      createPerlinSmokeSprite(
        192,
        224737,
        { r: 212, g: 122, b: 44 }, // Terracotta Amber
        { r: 44, g: 22, b: 12 },   // Obsidian Clay
        4.1
      ),
      createPerlinSmokeSprite(
        192,
        350377,
        { r: 228, g: 148, b: 54 }, // Raw Ochre Mist
        { r: 128, g: 58, b: 22 },  // Deep Terracotta
        4.6
      ),
      createPerlinSmokeSprite(
        192,
        479909,
        { r: 242, g: 184, b: 92 }, // Candlelight Gold
        { r: 162, g: 84, b: 32 },  // Warm Copper Haze
        5.2
      ),
    ];

    // Configure dual-stratum volumetric clouds with high scroll parallax contrast
    const clouds: FogCloud[] = [
      // FAR STRATUM (0.045x - 0.065x scroll parallax): Broad deep-sea ghost fog banks
      {
        stratum: 'far',
        spriteIdx: 0,
        baseX: 0.14,
        baseY: 0.18,
        widthScale: 0.95,
        heightScale: 0.72,
        parallaxSpeed: 0.05,
        driftSpeedX: 9,
        swellPeriod: 0.42,
        swellPhase: 0.3,
        rotation: 0.15,
        rotationSpeed: 0.012,
        baseAlpha: 0.16,
      },
      {
        stratum: 'far',
        spriteIdx: 1,
        baseX: 0.82,
        baseY: 0.38,
        widthScale: 1.05,
        heightScale: 0.78,
        parallaxSpeed: 0.058,
        driftSpeedX: -8,
        swellPeriod: 0.36,
        swellPhase: 2.1,
        rotation: -0.25,
        rotationSpeed: -0.01,
        baseAlpha: 0.15,
      },
      {
        stratum: 'far',
        spriteIdx: 0,
        baseX: 0.48,
        baseY: 0.76,
        widthScale: 1.15,
        heightScale: 0.82,
        parallaxSpeed: 0.046,
        driftSpeedX: 7,
        swellPeriod: 0.33,
        swellPhase: 4.4,
        rotation: 0.42,
        rotationSpeed: 0.008,
        baseAlpha: 0.14,
      },
      {
        stratum: 'far',
        spriteIdx: 1,
        baseX: 0.22,
        baseY: 1.18,
        widthScale: 0.98,
        heightScale: 0.76,
        parallaxSpeed: 0.062,
        driftSpeedX: -10,
        swellPeriod: 0.39,
        swellPhase: 1.2,
        rotation: -0.1,
        rotationSpeed: 0.011,
        baseAlpha: 0.15,
      },

      // MID STRATUM (0.16x - 0.22x scroll parallax): Faster billowing turquoise mist swells
      {
        stratum: 'mid',
        spriteIdx: 2,
        baseX: 0.75,
        baseY: 0.15,
        widthScale: 0.78,
        heightScale: 0.56,
        parallaxSpeed: 0.17,
        driftSpeedX: -18,
        swellPeriod: 0.58,
        swellPhase: 0.9,
        rotation: 0.3,
        rotationSpeed: -0.018,
        baseAlpha: 0.15,
      },
      {
        stratum: 'mid',
        spriteIdx: 3,
        baseX: 0.24,
        baseY: 0.54,
        widthScale: 0.84,
        heightScale: 0.6,
        parallaxSpeed: 0.195,
        driftSpeedX: 16,
        swellPeriod: 0.52,
        swellPhase: 2.8,
        rotation: -0.35,
        rotationSpeed: 0.016,
        baseAlpha: 0.145,
      },
      {
        stratum: 'mid',
        spriteIdx: 2,
        baseX: 0.66,
        baseY: 0.92,
        widthScale: 0.88,
        heightScale: 0.62,
        parallaxSpeed: 0.18,
        driftSpeedX: -15,
        swellPeriod: 0.49,
        swellPhase: 4.7,
        rotation: 0.2,
        rotationSpeed: -0.014,
        baseAlpha: 0.14,
      },
      {
        stratum: 'mid',
        spriteIdx: 3,
        baseX: 0.12,
        baseY: 1.32,
        widthScale: 0.76,
        heightScale: 0.54,
        parallaxSpeed: 0.21,
        driftSpeedX: 20,
        swellPeriod: 0.62,
        swellPhase: 5.5,
        rotation: -0.18,
        rotationSpeed: 0.02,
        baseAlpha: 0.135,
      },
      {
        stratum: 'mid',
        spriteIdx: 2,
        baseX: 0.5,
        baseY: 1.48,
        widthScale: 0.92,
        heightScale: 0.58,
        parallaxSpeed: 0.165,
        driftSpeedX: -13,
        swellPeriod: 0.55,
        swellPhase: 3.4,
        rotation: 0.12,
        rotationSpeed: -0.015,
        baseAlpha: 0.14,
      },
    ];

    let scrollY = window.scrollY || 0;
    let targetScrollY = scrollY;
    let scrollVelocity = 0;
    let smoothedVelocity = 0;

    const onWindowScroll = () => {
      targetScrollY = window.scrollY || 0;
    };

    const onLenisScroll = (e: any) => {
      if (typeof e?.scroll === 'number') {
        targetScrollY = e.scroll;
      }
      if (typeof e?.velocity === 'number') {
        scrollVelocity = e.velocity;
      }
    };

    window.addEventListener('scroll', onWindowScroll, { passive: true });
    window.addEventListener('resize', resize, { passive: true });
    if (lenis) {
      lenis.on('scroll', onLenisScroll);
    }

    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);

      // Virtual wrap bounds so fog clouds cycle infinitely and seamlessly across any scroll height
      const wrapHeight = height * 1.65;
      const wrapWidth = width * 1.4;
      const padX = width * 0.2;
      const padY = height * 0.32;

      const velAbs = Math.abs(smoothedVelocity);
      const velocityBoost = Math.min(0.45, velAbs * 0.012);
      const stretchY = 1 + Math.min(0.22, velAbs * 0.0055);
      const baseDim = Math.max(width, height);

      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      for (let i = 0; i < clouds.length; i++) {
        const c = clouds[i];
        const sprite = sprites[c.spriteIdx];

        // Slow undulating volumetric swells
        const swellSin = Math.sin(timeSec * c.swellPeriod + c.swellPhase);
        const swellCos = Math.cos(timeSec * c.swellPeriod * 0.72 + c.swellPhase);

        // Horizontal convective ocean drift + gentle swell
        let x = (c.baseX * width + timeSec * c.driftSpeedX + swellCos * 42) % wrapWidth;
        if (x < -padX) x += wrapWidth;
        if (x > width + padX) x -= wrapWidth;

        // Differential scroll parallax (Far: ~0.05x vs Mid: ~0.18x) creating underwater depth
        const scrollShift = scrollY * c.parallaxSpeed;
        let y = (c.baseY * height - scrollShift + swellSin * 28) % wrapHeight;
        while (y < -padY) y += wrapHeight;
        while (y > height + padY) y -= wrapHeight;

        // Breathing volume scale + slight vertical stretch under high scroll velocity
        const breathe = 1 + swellSin * 0.07;
        const drawW = baseDim * c.widthScale * breathe;
        const drawH = baseDim * c.heightScale * breathe * (c.stratum === 'mid' ? stretchY : 1 + (stretchY - 1) * 0.35);

        // Subtle bioluminescent luminance breathing & scroll wake boost
        const alphaPulse = 0.85 + 0.15 * swellCos;
        const finalAlpha = Math.min(0.28, c.baseAlpha * alphaPulse * (1 + (c.stratum === 'mid' ? velocityBoost : velocityBoost * 0.4)));

        ctx.save();
        ctx.globalAlpha = finalAlpha;
        ctx.translate(x, y);
        ctx.rotate(c.rotation + timeSec * c.rotationSpeed + swellSin * 0.04);
        ctx.drawImage(sprite, -drawW * 0.5, -drawH * 0.5, drawW, drawH);
        ctx.restore();
      }

      ctx.restore();
    };

    if (prefersReducedMotion) {
      drawFrame(0);
      return () => {
        window.removeEventListener('scroll', onWindowScroll);
        window.removeEventListener('resize', resize);
        if (lenis) lenis.off('scroll', onLenisScroll);
      };
    }

    const animate = (now: number) => {
      if (document.hidden) {
        lastTime = now;
        rafId = requestAnimationFrame(animate);
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;

      // Smooth scroll lerp & velocity damping
      const prevScroll = scrollY;
      scrollY += (targetScrollY - scrollY) * 0.14;
      const derivedVel = (scrollY - prevScroll) * 1.4;
      const targetVel = lenis ? scrollVelocity : derivedVel;
      smoothedVelocity += (targetVel - smoothedVelocity) * 0.12;
      if (!lenis) {
        scrollVelocity *= 0.9;
      }

      drawFrame(elapsed);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onWindowScroll);
      window.removeEventListener('resize', resize);
      if (lenis) {
        lenis.off('scroll', onLenisScroll);
      }
    };
  }, [lenis]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[1] select-none"
      style={{ mixBlendMode: 'screen' }}
      aria-hidden="true"
    />
  );
};
