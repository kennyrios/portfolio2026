/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { RealProject } from './types/portfolio';
import { AmbientDarkAtmosphere } from './components/AmbientDarkAtmosphere';
import { Navigation } from './components/Navigation';
import { IntroScrollHero } from './components/IntroScrollHero';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { RealProjectModal } from './components/RealProjectModal';
import { LenisProvider, useLenis } from './context/LenisContext';
import { SectionParallaxBridge } from './components/SectionParallaxBridge';
import { SmoothWaveHorizon } from './components/TornPaperHorizon';
import { OceanDepthMeter } from './components/OceanDepthMeter';

function PortfolioApp() {
  const [selectedProject, setSelectedProject] = useState<RealProject | null>(null);
  const { scrollTo } = useLenis();

  const handleScrollToContact = () => {
    scrollTo('#contact', { offset: -40, duration: 1.4 });
  };

  const handleScrollToWorks = () => {
    scrollTo('#works', { offset: -40, duration: 1.2 });
  };

  const handleScrollDownFromIntro = () => {
    scrollTo('#hero-content', { offset: 0, duration: 1.2 });
  };

  return (
    <div className="relative min-h-screen bg-[#0a0705] text-[#f5efe6] font-sans selection:bg-[#e09132]/30 selection:text-[#f5efe6]">
      {/* Warm Ochre & Obsidian Atmosphere with Antigravity Light Particles */}
      <AmbientDarkAtmosphere />

      {/* 3-Zone Editorial Navigation */}
      <Navigation onContactClick={handleScrollToContact} />

      {/* Gilded Vertical Scroll Filament */}
      <OceanDepthMeter />

      {/* Main Content Sections */}
      <main className="relative z-10">
        {/* Section 1: Looping Hero Video Banner with Parallax Pinning */}
        <div className="relative h-[200vh]">
          <div className="sticky top-0 h-screen w-full overflow-hidden z-10">
            <IntroScrollHero onScrollDown={handleScrollDownFromIntro} />
          </div>
        </div>

        {/* Section 2: Hero Overview Overlapping Video Horizon */}
        <div
          id="hero-content"
          className="relative z-20 shadow-[0_-30px_90px_rgba(0,0,0,0.95),0_-10px_30px_rgba(0,0,0,0.8)]"
          style={{ marginTop: '-100vh' }}
        >
          <SmoothWaveHorizon />

          <Hero
            onExploreWorks={handleScrollToWorks}
            onContactClick={handleScrollToContact}
          />
        </div>

        {/* Portfolio Flow Transparent Over Smoke Fog & Antigravity Light Field */}
        <div className="relative z-20 bg-transparent">
          <SectionParallaxBridge glyph="code" />

          <ProjectsSection onSelectProject={setSelectedProject} />

          <SectionParallaxBridge glyph="braces" />

          <AboutSection />

          <SectionParallaxBridge glyph="terminal" />

          <ContactSection />
        </div>
      </main>

      <Footer />

      <RealProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LenisProvider>
      <PortfolioApp />
    </LenisProvider>
  );
}
