import React, { useState, useRef, MouseEvent } from 'react';
import { RealProject } from '../types/portfolio';
import { ExternalLink, Globe, ArrowUpRight, Code2, Layers, PenTool, Terminal } from 'lucide-react';
import { MagneticElement } from './MagneticElement';
import { useCardParallax } from '../hooks/useCardParallax';

interface RealProjectCardProps {
  project: RealProject;
  onOpenModal: (project: RealProject) => void;
  index: number;
  columnIndex?: number;
  columnSpeed?: number;
  className?: string;
}

export const RealProjectCard: React.FC<RealProjectCardProps> = ({
  project,
  onOpenModal,
  index,
  columnIndex = 0,
  columnSpeed,
  className = '',
}) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const effectiveSpeed = columnSpeed ?? (columnIndex === 0 ? 0.08 : -0.07);
  const { containerRef, imageRef } = useCardParallax({
    speed: effectiveSpeed,
    imageSpeed: 0.05,
  });

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -2.6;
    const rotateY = ((x - centerX) / centerX) * 2.6;

    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;

    card.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(1)}deg) rotateY(${rotateY.toFixed(1)}deg)`;

    if (spotlightRef.current) {
      spotlightRef.current.style.background = `radial-gradient(640px circle at ${glareX.toFixed(1)}% ${glareY.toFixed(1)}%, rgba(240, 179, 81, 0.22) 0%, rgba(181, 84, 28, 0.1) 38%, transparent 74%)`;
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
    }
  };

  const projectNumber = String(index + 1).padStart(2, '0');

  return (
    <div
      ref={containerRef}
      className={`w-full will-change-transform transform-gpu transition-[transform] duration-75 ${className}`}
    >
      <div
        ref={cardRef}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => onOpenModal(project)}
        className="group relative flex flex-col justify-between rounded-2xl p-5 sm:p-6 transition-all duration-200 cursor-pointer overflow-hidden transform-gpu border"
        style={{
          transform: 'perspective(1200px) rotateX(0deg) rotateY(0deg)',
          backgroundColor: isHovered ? '#1a130e' : 'rgba(21, 16, 12, 0.88)',
          borderColor: isHovered ? 'rgba(240, 179, 81, 0.48)' : 'rgba(232, 185, 117, 0.14)',
          boxShadow: isHovered
            ? '0 24px 60px -12px rgba(0, 0, 0, 0.85), 0 0 36px -10px rgba(224, 145, 50, 0.28)'
            : '0 18px 40px -16px rgba(0, 0, 0, 0.65)',
          transition: 'transform 0.15s ease-out, border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease',
        }}
      >
        {/* Warm Ochre Hover Spotlight */}
        <div
          ref={spotlightRef}
          className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-200 z-0"
          style={{
            opacity: isHovered ? 1 : 0,
            background: 'radial-gradient(640px circle at 50% 50%, rgba(240, 179, 81, 0.22) 0%, rgba(181, 84, 28, 0.1) 38%, transparent 74%)',
          }}
        />

        {/* Card Header: Clean Unboxed Metadata */}
        <div className="relative z-10">
          <div className="flex items-center justify-between gap-4 mb-3">
            <div className="flex items-center gap-2 text-xs text-[#b8a998] truncate">
              {project.category === 'Web Development' ? (
                <Code2 className="w-3.5 h-3.5 stroke-[1.5] text-[#f0b351] icon-glow shrink-0" />
              ) : project.category === 'Product & UI/UX' ? (
                <Layers className="w-3.5 h-3.5 stroke-[1.5] text-[#f0b351] icon-glow shrink-0" />
              ) : (
                <PenTool className="w-3.5 h-3.5 stroke-[1.5] text-[#f0b351] icon-glow shrink-0" />
              )}
              <span className="font-mono tabular-nums text-[#e09132] font-medium">
                {projectNumber}.
              </span>
              <span className="truncate">{project.category}</span>
            </div>

            <MagneticElement radius={55} strength={0.35} innerStrength={0.18} className="z-20 shrink-0">
              <span
                className="inline-flex items-center gap-1 text-xs font-medium transition-colors duration-200 whitespace-nowrap"
                style={{ color: isHovered ? '#f0b351' : '#b8a998' }}
              >
                <span>Inspect</span>
                <ArrowUpRight className={`w-3.5 h-3.5 transition-transform duration-200 ${isHovered ? 'translate-x-0.5 -translate-y-0.5' : ''}`} />
              </span>
            </MagneticElement>
          </div>

          <div className="mb-4">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#847463] mb-1.5">
              <span className="font-medium text-[#b8a998]">
                {project.client}
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.location}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-display font-medium tracking-tight leading-snug text-[#f5efe6] group-hover:text-[#f0b351] transition-colors">
              {project.title}
            </h3>
          </div>
        </div>

        {/* Clean Bordered Media Showcase (No Fake Browser Bar) */}
        <div className="relative z-10 w-full rounded-xl overflow-hidden bg-[#0c0806] mb-4 border border-[#e8b975]/12 group-hover:border-[#f0b351]/35 transition-colors duration-200">
          <div className="relative aspect-[16/9] w-full bg-[#0a0705] flex items-center justify-center overflow-hidden">
            {imageError ? (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#1b130d] via-[#120c08] to-[#0a0705] text-[#f5efe6]">
                <Globe className="w-7 h-7 text-[#e09132] mb-2" />
                <p className="text-base font-display font-medium text-[#f5efe6]">{project.title}</p>
                <p className="text-xs text-[#847463] mt-1">{project.technologies.slice(0, 3).join(' · ')}</p>
              </div>
            ) : (
              <>
                <img
                  ref={imageRef}
                  src={project.imageUrl}
                  alt={`${project.title} showcase`}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  onLoad={() => setImageLoaded(true)}
                  onError={() => setImageError(true)}
                  className={`w-full h-full object-cover object-top will-change-transform transition-opacity duration-500 ${
                    imageLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{ transformOrigin: 'center center' }}
                />
                {!imageLoaded && (
                  <div className="absolute inset-0 bg-[#15100c] flex items-center justify-center">
                    <span className="text-xs text-[#847463]">Loading preview</span>
                  </div>
                )}
              </>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0705]/70 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Unboxed Tech Stack Line */}
        <div className="relative z-10 flex items-center gap-2 text-xs text-[#b8a998] leading-relaxed mb-4">
          <Terminal className="w-3.5 h-3.5 stroke-[1.4] text-[#f0b351] icon-glow shrink-0" />
          <p className="truncate">
            {project.technologies.slice(0, 5).join(' · ')}
            {project.technologies.length > 5 && (
              <span className="text-[#847463] font-mono ml-1.5">
                +{project.technologies.length - 5}
              </span>
            )}
          </p>
        </div>

        {/* Card Footer: Role & Direct Links */}
        <div className="relative z-10 pt-4 border-t border-[#e8b975]/12 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="text-[#b8a998] truncate max-w-[230px]">
            <span className="text-[#847463] mr-1.5">Role:</span>
            <span className="font-medium text-[#f5efe6]">{project.role}</span>
          </div>

          <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
            {project.liveUrl && (
              <MagneticElement radius={55} strength={0.28}>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-medium bg-[#e8b975]/10 hover:bg-[#f0b351] text-[#f5efe6] hover:text-[#0a0705] border border-[#e8b975]/20 hover:border-[#f0b351] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Live Site</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </MagneticElement>
            )}
            {project.figmaUrl && (
              <MagneticElement radius={55} strength={0.28}>
                <a
                  href={project.figmaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-medium bg-[#e8b975]/10 hover:bg-[#f0b351] text-[#f5efe6] hover:text-[#0a0705] border border-[#e8b975]/20 hover:border-[#f0b351] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Figma</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </MagneticElement>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
