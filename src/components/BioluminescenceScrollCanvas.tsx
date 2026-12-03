import React, { useEffect, useRef } from 'react';

// Fast Sine / Cosine lookup table for 60fps trigonometric efficiency
const SINE_TABLE_SIZE = 512;
const SINE_TABLE = new Float32Array(SINE_TABLE_SIZE);
const RAD_TO_INDEX = SINE_TABLE_SIZE / (Math.PI * 2);

for (let i = 0; i < SINE_TABLE_SIZE; i++) {
  SINE_TABLE[i] = Math.sin((i / SINE_TABLE_SIZE) * Math.PI * 2);
}

const fastSin = (angle: number): number => {
  let idx = (angle * RAD_TO_INDEX) | 0;
  idx = idx % SINE_TABLE_SIZE;
  if (idx < 0) idx += SINE_TABLE_SIZE;
  return SINE_TABLE[idx];
};

const fastCos = (angle: number): number => {
  let idx = ((angle + 1.5707963) * RAD_TO_INDEX) | 0;
  idx = idx % SINE_TABLE_SIZE;
  if (idx < 0) idx += SINE_TABLE_SIZE;
  return SINE_TABLE[idx];
};

interface RGB {
  r: number;
  g: number;
  b: number;
}

// Warm Ochre & Obsidian Atelier palette progression across scroll depth
const DEPTH_PALETTES: { threshold: number; primary: RGB; secondary: RGB; accent: RGB }[] = [
  {
    threshold: 0.0,
    primary: { r: 224, g: 145, b: 50 },  // Raw Ochre
    secondary: { r: 184, g: 94, b: 34 }, // Burnt Copper
    accent: { r: 245, g: 204, b: 122 },  // Candlelight Gold
  },
  {
    threshold: 0.3,
    primary: { r: 212, g: 114, b: 42 },  // Terracotta Ember
    secondary: { r: 156, g: 65, b: 22 }, // Burnt Sienna
    accent: { r: 240, g: 179, b: 81 },   // Warm Amber Gold
  },
  {
    threshold: 0.65,
    primary: { r: 232, g: 162, b: 72 },  // Gilded Amber
    secondary: { r: 146, g: 76, b: 32 }, // Smoked Bronze
    accent: { r: 245, g: 224, b: 176 },  // Pale Champagne Ivory
  },
  {
    threshold: 0.88,
    primary: { r: 196, g: 92, b: 36 },   // Deep Terracotta
    secondary: { r: 224, g: 145, b: 50 },// Raw Ochre
    accent: { r: 245, g: 204, b: 122 },  // Candlelight Gold
  },
];

const lerpColor = (c1: RGB, c2: RGB, factor: number): RGB => {
  const f = Math.max(0, Math.min(1, factor));
  return {
    r: Math.round(c1.r + (c2.r - c1.r) * f),
    g: Math.round(c1.g + (c2.g - c1.g) * f),
    b: Math.round(c1.b + (c2.b - c1.b) * f),
  };
};

const getDepthColors = (progress: number) => {
  const p = Math.max(0, Math.min(1, progress));
  let zoneIdx = 0;
  for (let i = 0; i < DEPTH_PALETTES.length - 1; i++) {
    if (p >= DEPTH_PALETTES[i].threshold && p <= DEPTH_PALETTES[i + 1].threshold) {
      zoneIdx = i;
      break;
    }
    if (i === DEPTH_PALETTES.length - 2 && p > DEPTH_PALETTES[i + 1].threshold) {
      zoneIdx = i + 1;
    }
  }

  if (zoneIdx >= DEPTH_PALETTES.length - 1) {
    const z = DEPTH_PALETTES[DEPTH_PALETTES.length - 1];
    return { primary: z.primary, secondary: z.secondary, accent: z.accent };
  }

  const zCurrent = DEPTH_PALETTES[zoneIdx];
  const zNext = DEPTH_PALETTES[zoneIdx + 1];
  const span = zNext.threshold - zCurrent.threshold;
  const factor = span > 0 ? (p - zCurrent.threshold) / span : 0;

  return {
    primary: lerpColor(zCurrent.primary, zNext.primary, factor),
    secondary: lerpColor(zCurrent.secondary, zNext.secondary, factor),
    accent: lerpColor(zCurrent.accent, zNext.accent, factor),
  };
};

interface AntigravityParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  depth: number;       // 0.25 (far) to 1.0 (near)
  baseLength: number;  // directional capsule length
  thickness: number;   // stroke width
  alphaBase: number;
  phase: number;
  toneBias: number;    // 0..1 blend between primary/accent/ivory
  excitation: number;  // 0..1 energy boost near pointer or fast scroll
}

/**
 * Antigravity-inspired weightless light particle field:
 * - Directional luminous micro-capsules & suspended sparks aligned along velocity/flow
 * - Smooth organic curl-noise zero-gravity drift across 3 depth planes
 * - Magnetic pointer equilibrium ring (gentle tangential swirl + soft inner repulsion, zero click ripples)
 * - Scroll-synchronized depth parallax & soft velocity stretching
 */
export const BioluminescenceScrollCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      if (!canvas) return;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    // Scroll state
    let currentScrollY = window.scrollY || 0;
    let targetScrollY = currentScrollY;
    let lastScrollY = currentScrollY;
    let scrollVelocity = 0;
    let smoothedVelocity = 0;
    let scrollProgress = 0;
    let targetScrollProgress = 0;

    // Pointer magnetic field state (hover/move only — zero click ripples)
    let mouseX = width * 0.5;
    let mouseY = height * 0.5;
    let targetMouseX = mouseX;
    let targetMouseY = mouseY;
    let pointerActive = false;
    let pointerStrength = 0;

    // Initialize crisp Antigravity micro-capsule particle field
    const PARTICLE_COUNT = Math.min(240, Math.max(95, Math.floor((width * height) / 6200)));
    const particles: AntigravityParticle[] = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const depth = 0.25 + Math.pow(Math.random(), 1.35) * 0.75;
      const isHighlight = i % 5 === 0;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        angle: Math.random() * Math.PI * 2,
        depth,
        baseLength: (isHighlight ? 4.5 : 2.2) + depth * 6.5,
        thickness: 0.75 + depth * 1.15,
        alphaBase: 0.16 + depth * 0.42 + (isHighlight ? 0.14 : 0),
        phase: Math.random() * Math.PI * 2,
        toneBias: Math.random(),
        excitation: 0,
      });
    }

    const onScroll = () => {
      targetScrollY = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScrollProgress = Math.max(0, Math.min(1, targetScrollY / maxScroll));
    };

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
      pointerActive = true;
    };

    const onMouseLeave = () => {
      pointerActive = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        targetMouseX = e.touches[0].clientX;
        targetMouseY = e.touches[0].clientY;
        pointerActive = true;
      }
    };

    const onTouchEnd = () => {
      pointerActive = false;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('resize', resize, { passive: true });

    onScroll();

    let rafId: number;
    let time = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      if (document.hidden) {
        rafId = requestAnimationFrame(animate);
        return;
      }

      const deltaMs = Math.min(now - lastTime, 40);
      lastTime = now;
      const dt = deltaMs / 1000;
      time += dt;

      // Smooth scroll interpolation
      currentScrollY += (targetScrollY - currentScrollY) * 0.14;
      scrollProgress += (targetScrollProgress - scrollProgress) * 0.1;

      scrollVelocity = currentScrollY - lastScrollY;
      smoothedVelocity += (scrollVelocity - smoothedVelocity) * 0.14;
      lastScrollY = currentScrollY;

      // Smooth pointer tracking and fade-in/out of magnetic field
      mouseX += (targetMouseX - mouseX) * 0.14;
      mouseY += (targetMouseY - mouseY) * 0.14;
      pointerStrength += ((pointerActive ? 1 : 0) - pointerStrength) * 0.08;

      const { primary, secondary, accent } = getDepthColors(scrollProgress);

      ctx.clearRect(0, 0, width, height);

      // Bright layered warm-ochre & candlelight pointer flare (zero water ripples)
      if (pointerStrength > 0.02) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';

        // 1. Wide warm atmospheric aura
        const haloR = 320;
        const halo = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, haloR);
        halo.addColorStop(0, `rgba(${accent.r}, ${accent.g}, ${accent.b}, ${(0.18 * pointerStrength).toFixed(4)})`);
        halo.addColorStop(0.42, `rgba(${primary.r}, ${primary.g}, ${primary.b}, ${(0.085 * pointerStrength).toFixed(4)})`);
        halo.addColorStop(0.75, `rgba(${secondary.r}, ${secondary.g}, ${secondary.b}, ${(0.025 * pointerStrength).toFixed(4)})`);
        halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(mouseX, mouseY, haloR, 0, Math.PI * 2);
        ctx.fill();

        // 2. Bright inner candlelight core
        const coreR = 115;
        const core = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, coreR);
        core.addColorStop(0, `rgba(255, 245, 220, ${(0.28 * pointerStrength).toFixed(4)})`);
        core.addColorStop(0.38, `rgba(${accent.r}, ${accent.g}, ${accent.b}, ${(0.16 * pointerStrength).toFixed(4)})`);
        core.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = core;
        ctx.beginPath();
        ctx.arc(mouseX, mouseY, coreR, 0, Math.PI * 2);
        ctx.fill();

        // 3. Radiant pinpoint shimmer at pointer center
        const pinR = 28;
        const pin = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, pinR);
        pin.addColorStop(0, `rgba(255, 250, 238, ${(0.46 * pointerStrength).toFixed(4)})`);
        pin.addColorStop(0.5, `rgba(${accent.r}, ${accent.g}, ${accent.b}, ${(0.18 * pointerStrength).toFixed(4)})`);
        pin.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = pin;
        ctx.beginPath();
        ctx.arc(mouseX, mouseY, pinR, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      // Antigravity luminous micro-capsules & suspended sparks
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';

      const velocityMag = Math.abs(smoothedVelocity);
      const scrollStream = Math.min(1, velocityMag / 18);
      const fieldOuterRadius = Math.min(380, Math.max(260, width * 0.27));
      const baseOrbitRadius = fieldOuterRadius * 0.42;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // 1. Broad, graceful organic curl flow across the canvas
        const nx = p.x * 0.0022;
        const ny = p.y * 0.0022;
        const flowAngle =
          fastSin(nx * 2.0 + time * 0.18 + p.phase * 0.28) * Math.PI +
          fastCos(ny * 2.1 - time * 0.14 + p.depth * 1.3) * Math.PI * 0.85;

        const baseSpeed = 0.28 + p.depth * 0.36;
        let ax = fastCos(flowAngle) * baseSpeed * 0.068;
        let ay = fastSin(flowAngle) * baseSpeed * 0.068 - 0.009 * p.depth;

        // 2. Intermediate Antigravity attraction with airy radial spread around the bright cursor
        let targetExcitation = 0;
        if (pointerStrength > 0.02) {
          const dx = mouseX - p.x;
          const dy = mouseY - p.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < fieldOuterRadius * fieldOuterRadius && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const falloff = 1 - dist / fieldOuterRadius;
            const invDist = 1 / dist;
            const dirX = dx * invDist;
            const dirY = dy * invDist;

            // Tangential swirl vector (graceful orbital glide)
            const tangX = -dirY;
            const tangY = dirX;

            // Per-particle equilibrium shell keeps particles evenly spread instead of clumping
            const personalOrbit = baseOrbitRadius * (0.72 + 0.56 * p.toneBias);
            const radialDelta = (dist - personalOrbit) / personalOrbit;
            const radialForce =
              dist < personalOrbit
                ? -Math.min(0.95, (1 - dist / personalOrbit) * 0.92) * pointerStrength
                : Math.min(1.05, (0.24 + radialDelta * 0.62) * (0.4 + 0.6 * falloff)) * pointerStrength;

            const swirlForce = (0.48 + 0.34 * p.depth) * (0.3 + 0.7 * falloff) * pointerStrength;
            const depthWeight = 0.6 + p.depth * 0.45;

            ax += (dirX * radialForce * 0.25 + tangX * swirlForce * 0.26) * depthWeight;
            ay += (dirY * radialForce * 0.25 + tangY * swirlForce * 0.26) * depthWeight;

            targetExcitation = Math.max(targetExcitation, Math.min(1, Math.pow(falloff, 0.8) * 1.05 * pointerStrength));
          }
        }

        // 3. Scroll momentum integration (parallax vertical current)
        if (velocityMag > 0.5) {
          targetExcitation = Math.max(targetExcitation, Math.min(0.75, scrollStream * 0.85));
        }

        p.excitation += (targetExcitation - p.excitation) * 0.1;

        // Silky high-inertia damping for graceful curved trajectories
        p.vx = (p.vx + ax) * 0.952;
        p.vy = (p.vy + ay) * 0.952;

        // Gentle speed cap keeping motion unhurried and poised
        const speedSq = p.vx * p.vx + p.vy * p.vy;
        const maxSpeed = 3.4 * p.depth + 0.85;
        if (speedSq > maxSpeed * maxSpeed) {
          const scale = maxSpeed / Math.sqrt(speedSq);
          p.vx *= scale;
          p.vy *= scale;
        }

        // Apply position + depth-scaled scroll parallax shift
        p.x += p.vx;
        p.y += p.vy - smoothedVelocity * (0.14 + p.depth * 0.26);

        // Seamless viewport wrapping
        const pad = 28;
        if (p.x < -pad) p.x = width + pad;
        if (p.x > width + pad) p.x = -pad;
        if (p.y < -pad) p.y = height + pad;
        if (p.y > height + pad) p.y = -pad;

        // Smoothly orient particle capsule along total motion vector (including scroll drift)
        const motionVx = p.vx;
        const motionVy = p.vy - smoothedVelocity * (0.08 + p.depth * 0.12);
        const motionSpeed = Math.sqrt(motionVx * motionVx + motionVy * motionVy);
        if (motionSpeed > 0.03) {
          const targetAngle = Math.atan2(motionVy, motionVx);
          // Shortest angular interpolation
          let diff = targetAngle - p.angle;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          p.angle += diff * 0.18;
        }

        // Shimmering breath + excitation luminance
        const breath = 0.78 + 0.22 * fastSin(time * (1.2 + p.depth * 0.9) + p.phase);
        const alpha = Math.min(0.95, p.alphaBase * breath + p.excitation * 0.45);

        // Capsule length stretches gracefully with speed and excitation
        const len = p.baseLength * (0.65 + p.excitation * 0.85) + Math.min(18, motionSpeed * 3.6);
        const halfLen = len * 0.5;
        const cosA = Math.cos(p.angle);
        const sinA = Math.sin(p.angle);

        const x1 = p.x - cosA * halfLen;
        const y1 = p.y - sinA * halfLen;
        const x2 = p.x + cosA * halfLen;
        const y2 = p.y + sinA * halfLen;

        // Color selection across Warm Ochre, Candlelight Gold, Burnt Copper & Warm Ivory
        const tone = p.toneBias < 0.45 ? accent : p.toneBias < 0.82 ? primary : secondary;
        const mixIvory = Math.min(1, p.excitation * 0.65 + (p.toneBias > 0.86 ? 0.35 : 0));
        const r = Math.round(tone.r + (245 - tone.r) * mixIvory);
        const g = Math.round(tone.g + (239 - tone.g) * mixIvory);
        const b = Math.round(tone.b + (230 - tone.b) * mixIvory);

        // Soft ambient glow sheath for near or excited strokes
        if (p.depth > 0.55 || p.excitation > 0.2) {
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.26).toFixed(3)})`;
          ctx.lineWidth = p.thickness * 3.2;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }

        // Crisp luminous Antigravity capsule core
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = p.thickness;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      ctx.restore();

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[3] select-none"
      style={{
        mixBlendMode: 'screen',
      }}
      aria-hidden="true"
    />
  );
};
