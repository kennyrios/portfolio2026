import React from 'react';
import { SKILLS_SERVICES } from '../data/portfolioData';
import { TechnicalCapabilitiesMatrix } from './TechnicalCapabilitiesMatrix';
import { ScrollReveal } from './ScrollReveal';
import { useSectionParallax } from '../hooks/useSectionParallax';
import { Terminal, GitBranch, Code2, Server, Cpu } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const bioColumnParallaxRef = useSectionParallax<HTMLDivElement>({
    speedY: 0.07,
    maxTranslateY: 40,
  });

  return (
    <section id="about" className="relative py-28 sm:py-36 px-6 sm:px-10 max-w-7xl mx-auto z-10 space-y-28 sm:space-y-36">
      {/* 1. Bio & Background */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-16 border-b border-[#e8b975]/15">
        <div ref={bioColumnParallaxRef} className="lg:col-span-5 space-y-4 will-change-transform">
          <ScrollReveal variant="fade-up" duration={650}>
            <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#e09132]">
              <Terminal className="w-3.5 h-3.5 stroke-[1.5] text-[#f0b351] icon-glow" />
              <span>Full-Stack Engineering & Craft</span>
            </p>
          </ScrollReveal>
          <ScrollReveal variant="fade-up" delay={100} duration={700}>
            <h2 className="text-4xl sm:text-5xl font-display font-medium tracking-tight text-[#f5efe6] leading-[1.08] [text-wrap:balance]">
              A developer’s precision with a <span className="italic text-[#f0b351]">designer’s eye</span>.
            </h2>
          </ScrollReveal>
          <ScrollReveal variant="fade-up" delay={200} duration={650}>
            <div className="pt-3 text-xs text-[#b8a998] space-y-1.5">
              <p>Calgary, Alberta, Canada · Remote & Hybrid</p>
              <p>
                Direct:{' '}
                <a
                  href="mailto:kennyrgrafico@gmail.com"
                  className="text-[#f5efe6] hover:text-[#f0b351] font-medium transition-colors"
                >
                  kennyrgrafico@gmail.com
                </a>
              </p>
            </div>
          </ScrollReveal>
        </div>

        <div className="lg:col-span-7 space-y-6 text-base sm:text-lg text-[#b8a998] leading-relaxed font-light">
          <ScrollReveal variant="fade-up" delay={120} duration={650}>
            <p>
              I am a <strong className="text-[#f5efe6] font-medium">Full-Stack Web Developer and Digital Solutions Specialist</strong> with over 14 years of hands-on experience engineering high-performance web applications, scalable CMS architectures, and interactive digital products.
            </p>
          </ScrollReveal>
          <ScrollReveal variant="fade-up" delay={220} duration={650}>
            <p>
              My approach connects end-to-end engineering fundamentals—<strong className="text-[#f5efe6] font-medium">React, Node.js, Python, PHP, JavaScript ES6+, TypeScript, and SQL databases</strong>—with modern AI-assisted development workflows (<strong className="text-[#f5efe6] font-medium">Claude Code, OpenAI Codex, Copilot, Google AI Studio</strong>). This enables rapid scaffolding, automated boilerplate, and precise business logic delivery.
            </p>
          </ScrollReveal>
          <ScrollReveal variant="fade-up" delay={320} duration={650}>
            <p>
              In recent enterprise roles, I have led technical execution for flagship North American brands, notably <strong className="text-[#f5efe6] font-medium">Avenue Living Asset Management</strong> (managing 15+ corporate web properties, interactive Mapbox geospatial mapping, and automated HubSpot/GA4 funnels) and <strong className="text-[#f5efe6] font-medium">Mini Mall Storage Properties</strong> (scaling location search and conversion flows across 60+ North American sites).
            </p>
          </ScrollReveal>
          <ScrollReveal variant="fade-up" delay={420} duration={650}>
            <p>
              Because my background bridges graphic design rigor with full-stack engineering, I deliver solutions that are structurally sound under the hood as well as visually refined, accessible (WCAG), and conversion-driven.
            </p>
          </ScrollReveal>
        </div>
      </div>

      {/* 2. Technical Capabilities Matrix */}
      <TechnicalCapabilitiesMatrix />

      {/* 3. Services & Core Disciplines */}
      <div>
        <ScrollReveal variant="fade-up" duration={650}>
          <div className="mb-12">
            <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#e09132] mb-2">
              <GitBranch className="w-3.5 h-3.5 stroke-[1.5] text-[#f0b351] icon-glow" />
              <span>Disciplines</span>
            </p>
            <h3 className="text-3xl sm:text-4xl font-display font-medium tracking-tight text-[#f5efe6]">
              Full-Stack Capabilities & <span className="italic text-[#f0b351]">Execution</span>
            </h3>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {SKILLS_SERVICES.map((serv, idx) => {
            const ServiceIcon = idx === 0 ? Code2 : idx === 1 ? Server : Cpu;
            return (
              <ScrollReveal
                key={serv.number}
                variant="fade-up"
                delay={idx * 140}
                duration={700}
                distance={28}
                className="h-full"
              >
                <div className="p-8 bg-[#15100c]/85 hover:bg-[#1c150f] border border-[#e8b975]/14 hover:border-[#f0b351]/35 rounded-2xl transition-all duration-200 flex flex-col justify-between space-y-6 shadow-xl h-full group">
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs tabular-nums text-[#e09132] font-medium">
                        {serv.number}.
                      </span>
                      <ServiceIcon className="w-4 h-4 stroke-[1.4] text-[#f0b351] icon-glow transition-colors" />
                    </div>
                    <h4 className="text-2xl font-display font-medium text-[#f5efe6] group-hover:text-[#f0b351] transition-colors">
                      {serv.title}
                    </h4>
                    <p className="text-sm text-[#b8a998] font-light leading-relaxed">
                      {serv.description}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#e8b975]/12 text-xs text-[#847463] leading-relaxed">
                    {serv.tags.join(' · ')}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
