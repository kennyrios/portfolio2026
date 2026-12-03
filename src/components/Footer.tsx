import React from 'react';
import { ArrowUp, Github, Globe, Code2 } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { MagneticElement } from './MagneticElement';
import { useLenis } from '../context/LenisContext';
import { KennyLogo } from './KennyLogo';

export const Footer: React.FC = () => {
  const { scrollTo } = useLenis();

  const scrollToTop = () => {
    scrollTo(0, { duration: 1.4 });
  };

  return (
    <footer className="relative border-t border-[#e8b975]/12 bg-[#0c0806] text-[#b8a998] py-16 sm:py-20 px-6 z-10">
      <ScrollReveal variant="fade-up" duration={650} distance={20}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Left: Brand & Copyright */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-3">
              <KennyLogo className="w-6 h-auto" fillColor="#f5efe6" accentColor="#e09132" />
              <p className="text-xl font-display font-medium text-[#f5efe6]">Kenny Rios</p>
            </div>
            <p className="text-xs text-[#b8a998]">
              Calgary, AB, Canada
            </p>
            <p className="inline-flex items-center gap-2 text-xs text-[#847463] font-light">
              <Code2 className="w-3.5 h-3.5 stroke-[1.4] text-[#f0b351] icon-glow shrink-0" />
              <span>© {new Date().getFullYear()} Kenny Alejandro Rios Avila · Full-Stack Developer & Digital Solutions.</span>
            </p>
          </div>

          {/* Center: Contact & Links */}
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium">
            <a
              href="mailto:kennyrgrafico@gmail.com"
              className="text-[#f0b351] hover:text-[#f5efe6] transition-colors"
            >
              kennyrgrafico@gmail.com
            </a>
            <a
              href="https://github.com/kennyrios"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-[#b8a998] hover:text-[#f5efe6] transition-colors"
            >
              <Github className="w-3.5 h-3.5 text-[#f0b351]/90 icon-glow" />
              <span>GitHub</span>
            </a>
            <a
              href="https://kennyrios.github.io/portfolio2026/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-[#b8a998] hover:text-[#f5efe6] transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-[#f0b351]/90 icon-glow" />
              <span>Portfolio 2026</span>
            </a>
            <a
              href="https://kennyrios.github.io/projects/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-[#b8a998] hover:text-[#f5efe6] transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-[#f0b351]/90 icon-glow" />
              <span>Archive</span>
            </a>
          </div>

          {/* Right: Back to Top */}
          <MagneticElement radius={65} strength={0.35}>
            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-2 px-5 py-3 bg-[#e8b975]/10 hover:bg-[#f0b351] text-[#f5efe6] hover:text-[#0a0705] border border-[#e8b975]/20 hover:border-[#f0b351] rounded-full text-xs font-medium transition-colors duration-200 cursor-pointer shadow-lg whitespace-nowrap"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </MagneticElement>
        </div>
      </ScrollReveal>
    </footer>
  );
};
