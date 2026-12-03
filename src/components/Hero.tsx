import React from 'react';
import { ArrowDown, ArrowUpRight, Terminal, Mail, Code2, Layers, Compass, Cpu } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { MagneticElement } from './MagneticElement';
import { useSectionParallax } from '../hooks/useSectionParallax';
import { useScrollVelocitySkew } from '../hooks/useScrollVelocitySkew';
import { LetterRevealHeadline } from './LetterRevealHeadline';

interface HeroProps {
  onExploreWorks: () => void;
  onContactClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWorks, onContactClick }) => {
  const statsParallaxRef = useSectionParallax<HTMLDivElement>({
    speedY: 0.07,
    maxTranslateY: 40,
  });

  const trajectorySkewRef = useScrollVelocitySkew<HTMLDivElement>({
    strength: 0.02,
    maxSkew: 1.0,
    shiftStrength: 0.18,
    damping: 0.11,
  });

  return (
    <div className="relative w-full overflow-hidden bg-[#0a0705]">
      {/* Warm Obsidian & Burnt Sienna Atelier Wash (replaces cold blue ocean image) */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 85% 65% at 18% 12%, rgba(156, 65, 22, 0.24) 0%, rgba(74, 34, 14, 0.12) 42%, rgba(10, 7, 5, 0.96) 80%)',
          }}
        />
        <div
          className="absolute -top-24 right-[-10%] w-[620px] h-[620px] rounded-full blur-3xl opacity-20"
          style={{
            background: 'radial-gradient(circle, #e09132 0%, #5c280e 52%, transparent 76%)',
          }}
        />
        {/* Bottom dissolution seamlessly into transparent deep atelier atmosphere */}
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#0a0705] via-[#0a0705]/75 to-transparent" />
      </div>

      <section className="relative min-h-[85vh] flex flex-col justify-between pt-20 sm:pt-28 pb-16 px-6 max-w-7xl mx-auto z-10">
        {/* Top Metadata Line (Clean unboxed editorial text, zero pills, zero pulsing dots) */}
        <ScrollReveal variant="fade-up" delay={50} duration={600}>
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#b8a998] pb-6 border-b border-[#e8b975]/12">
            <div className="flex flex-wrap items-center gap-2.5">
              <Terminal className="w-3.5 h-3.5 stroke-[1.5] text-[#f0b351] icon-glow" />
              <span className="text-[#f5efe6] font-medium">Full-Stack Developer & Solutions Architect</span>
              <span aria-hidden="true" className="text-[#7c5228]">·</span>
              <span>Calgary, Canada</span>
            </div>
            <a
              href="mailto:kennyrgrafico@gmail.com"
              className="inline-flex items-center gap-1.5 font-mono text-[#f0b351] hover:text-[#f5efe6] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 stroke-[1.5] icon-glow" />
              <span>kennyrgrafico@gmail.com</span>
            </a>
          </div>
        </ScrollReveal>

        {/* Main Editorial Hero Headline */}
        <div className="my-auto py-14 lg:py-20">
          <div className="max-w-5xl space-y-8">
            <LetterRevealHeadline
              text="Crafting scalable web applications & high-performance digital systems."
              className="text-4xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] leading-[1.02]"
              staggerMs={26}
              durationMs={900}
              initialDelayMs={120}
            />

            <ScrollReveal variant="fade-up" delay={240} duration={700}>
              <p className="text-base sm:text-lg text-[#b8a998] font-light leading-relaxed max-w-3xl text-balance">
                Full-Stack Web Developer with 14+ years of experience engineering robust web applications, scalable CMS platforms, custom APIs, and high-conversion digital systems. Combining solid engineering fundamentals (React, Node.js, Python, PHP, JavaScript ES6+) with AI-assisted tools (Copilot, Claude Code, OpenAI Codex, Google AI Studio) to build resilient, performance-tuned platforms for enterprise leaders including Avenue Living Asset Management and Mini Mall Storage Properties.
              </p>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delay={320} duration={650}>
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <MagneticElement radius={75} strength={0.35} innerStrength={0.15}>
                  <button
                    type="button"
                    onClick={onExploreWorks}
                    className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#f5efe6] hover:bg-[#f0b351] text-[#0a0705] font-semibold text-xs tracking-wide rounded-full transition-all shadow-xl cursor-pointer hover:scale-[1.02] whitespace-nowrap"
                  >
                    <span>Explore Selected Works</span>
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </MagneticElement>

                <MagneticElement radius={75} strength={0.35} innerStrength={0.15}>
                  <button
                    type="button"
                    onClick={onContactClick}
                    className="inline-flex items-center gap-2.5 px-7 py-4 bg-transparent hover:bg-[#e8b975]/10 border border-[#e8b975]/25 hover:border-[#f0b351]/60 text-[#f5efe6] text-xs font-medium tracking-wide rounded-full transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span>Start a Conversation</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#f0b351]" />
                  </button>
                </MagneticElement>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* 14+ Years Design & Dev Experience Pillars */}
        <div ref={statsParallaxRef} className="pt-10 will-change-transform">
          <ScrollReveal variant="fade-up" delay={140} duration={600}>
            <div
              ref={trajectorySkewRef}
              className="p-6 sm:p-8 lg:p-10 rounded-2xl bg-[#15100c]/85 border border-[#e8b975]/14 backdrop-blur-md space-y-8 will-change-transform"
            >
              {/* Core Experience Headline */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#e8b975]/12">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-4 sm:gap-8">
                  <div className="shrink-0">
                    <span className="text-5xl sm:text-6xl font-display font-medium text-[#f0b351] tabular-nums leading-none">
                      14+
                    </span>
                    <span className="block text-xs uppercase tracking-[0.16em] text-[#b8a998] mt-1.5">
                      Years Design & Dev Experience
                    </span>
                  </div>
                  <div className="hidden sm:block h-12 w-px bg-[#e8b975]/15 shrink-0 self-center" />
                  <p className="text-sm sm:text-[15px] text-[#b8a998] max-w-2xl font-light leading-relaxed">
                    A continuous dual-discipline engineering practice bridging scalable web architectures, custom APIs, dynamic geospatial locators, and human-centered UI/UX systems.
                  </p>
                </div>
              </div>

              {/* Four Pillars (Clean whitespace & hairline separation with minimalistic tech icons) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="space-y-2 group">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#f0b351] tabular-nums">
                    <Code2 className="w-3.5 h-3.5 stroke-[1.5] icon-glow" />
                    <span>01.</span>
                  </div>
                  <p className="text-lg font-display font-medium text-[#f5efe6]">Full-Stack Systems</p>
                  <p className="text-xs sm:text-[13px] text-[#b8a998] leading-relaxed font-light">
                    React, TypeScript, Node.js, Python, PHP, custom REST APIs, relational schemas, and enterprise headless CMS.
                  </p>
                </div>

                <div className="space-y-2 group">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#f0b351] tabular-nums">
                    <Layers className="w-3.5 h-3.5 stroke-[1.5] icon-glow" />
                    <span>02.</span>
                  </div>
                  <p className="text-lg font-display font-medium text-[#f5efe6]">UI/UX & Design Systems</p>
                  <p className="text-xs sm:text-[13px] text-[#b8a998] leading-relaxed font-light">
                    Figma-to-code fidelity, WCAG accessibility, fluid motion, component libraries, and conversion-optimized funnels.
                  </p>
                </div>

                <div className="space-y-2 group">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#f0b351] tabular-nums">
                    <Compass className="w-3.5 h-3.5 stroke-[1.5] icon-glow" />
                    <span>03.</span>
                  </div>
                  <p className="text-lg font-display font-medium text-[#f5efe6]">Geospatial & Data</p>
                  <p className="text-xs sm:text-[13px] text-[#b8a998] leading-relaxed font-light">
                    Custom Mapbox multi-location locators, dynamic pricing engines, reservation funnels, and CRM pipelines.
                  </p>
                </div>

                <div className="space-y-2 group">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#f0b351] tabular-nums">
                    <Cpu className="w-3.5 h-3.5 stroke-[1.5] icon-glow" />
                    <span>04.</span>
                  </div>
                  <p className="text-lg font-display font-medium text-[#f5efe6]">AI-Assisted Delivery</p>
                  <p className="text-xs sm:text-[13px] text-[#b8a998] leading-relaxed font-light">
                    AI-assisted workflows (Claude Code, Copilot, Codex, Google AI Studio), Core Web Vitals optimization, and CI/CD pipelines.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
