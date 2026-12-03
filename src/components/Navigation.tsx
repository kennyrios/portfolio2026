import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { KennyLogo } from './KennyLogo';
import { useLenis } from '../context/LenisContext';
import { MagneticElement } from './MagneticElement';

interface NavigationProps {
  onContactClick: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ onContactClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollTo } = useLenis();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    scrollTo(targetId, { offset: -40, duration: 1.2 });
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#0a0705]/85 border-b border-[#e8b975]/12">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Brand Monogram */}
        <a
          href="#"
          aria-label="Kenny Rios home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo(0, { duration: 1.2 });
          }}
          className="flex items-center text-[#f5efe6] hover:text-[#f0b351] transition-colors shrink-0 group cursor-pointer"
        >
          <KennyLogo className="w-16 sm:w-20 h-auto group-hover:scale-105 transition-transform" fillColor="#f5efe6" accentColor="#e09132" />
        </a>

        {/* Zone 2: Clean Editorial Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-xs tracking-[0.14em] uppercase text-[#b8a998]">
          <a
            href="#works"
            onClick={(e) => handleNavClick(e, '#works')}
            className="hover:text-[#f5efe6] transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 border-b border-transparent hover:border-[#e09132]/70"
          >
            Works
          </a>
          <a
            href="#capabilities"
            onClick={(e) => handleNavClick(e, '#capabilities')}
            className="hover:text-[#f5efe6] transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 border-b border-transparent hover:border-[#e09132]/70"
          >
            Capabilities
          </a>
          <a
            href="#about"
            onClick={(e) => handleNavClick(e, '#about')}
            className="hover:text-[#f5efe6] transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 border-b border-transparent hover:border-[#e09132]/70"
          >
            About
          </a>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="hover:text-[#f5efe6] transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 border-b border-transparent hover:border-[#e09132]/70"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <MagneticElement radius={60} strength={0.35}>
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-medium text-[#0a0705] bg-[#f5efe6] hover:bg-[#f0b351] rounded-full transition-colors whitespace-nowrap shrink-0 shadow-lg cursor-pointer"
            >
              <span>Let’s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </MagneticElement>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#b8a998] hover:text-[#f5efe6] focus-visible:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#e8b975]/12 bg-[#110c08] px-6 py-6 flex flex-col gap-4 text-xs uppercase tracking-[0.16em]">
          <a
            href="#works"
            onClick={(e) => {
              setMobileMenuOpen(false);
              handleNavClick(e, '#works');
            }}
            className="text-[#b8a998] hover:text-[#f5efe6] cursor-pointer py-1"
          >
            Works
          </a>
          <a
            href="#capabilities"
            onClick={(e) => {
              setMobileMenuOpen(false);
              handleNavClick(e, '#capabilities');
            }}
            className="text-[#b8a998] hover:text-[#f5efe6] cursor-pointer py-1"
          >
            Capabilities
          </a>
          <a
            href="#about"
            onClick={(e) => {
              setMobileMenuOpen(false);
              handleNavClick(e, '#about');
            }}
            className="text-[#b8a998] hover:text-[#f5efe6] cursor-pointer py-1"
          >
            About
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              setMobileMenuOpen(false);
              handleNavClick(e, '#contact');
            }}
            className="text-[#b8a998] hover:text-[#f5efe6] cursor-pointer py-1"
          >
            Contact
          </a>
        </div>
      )}
    </header>
  );
};
