import React, { useEffect } from 'react';
import { RealProject } from '../types/portfolio';
import { X, ExternalLink, TrendingUp, CheckCircle, Code2, Globe } from 'lucide-react';
import { useLenis } from '../context/LenisContext';
import { MagneticElement } from './MagneticElement';

interface RealProjectModalProps {
  project: RealProject | null;
  onClose: () => void;
}

export const RealProjectModal: React.FC<RealProjectModalProps> = ({ project, onClose }) => {
  const { lenis } = useLenis();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      lenis?.stop();
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      lenis?.start();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, lenis]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#130e0a] border border-[#e8b975]/18 rounded-3xl shadow-2xl flex flex-col text-[#f5efe6]"
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
      >
        {/* Sticky Top Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-8 py-4 bg-[#130e0a]/95 border-b border-[#e8b975]/14 backdrop-blur-md">
          <div className="flex items-center gap-2.5 text-xs text-[#b8a998] truncate">
            <span className="font-medium text-[#e09132]">{project.category}</span>
            <span aria-hidden="true" className="text-[#847463]">·</span>
            <span className="font-medium text-[#f5efe6] truncate">{project.client}</span>
          </div>

          <MagneticElement radius={55} strength={0.35}>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-[#b8a998] hover:text-[#f5efe6] rounded-full hover:bg-[#e8b975]/10 transition-colors cursor-pointer border border-transparent hover:border-[#e8b975]/20"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </MagneticElement>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 lg:p-10 space-y-8">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#b8a998] mb-2">
              <span>{project.location}</span>
              <span aria-hidden="true" className="text-[#847463]">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
              <span aria-hidden="true" className="text-[#847463]">·</span>
              <span className="text-[#f0b351] font-medium">{project.role}</span>
            </div>
            <h2
              id="modal-project-title"
              className="text-3xl sm:text-4xl lg:text-5xl font-display font-medium tracking-tight text-[#f5efe6] mb-4 [text-wrap:balance]"
            >
              {project.title}
            </h2>
            <p className="text-base sm:text-lg text-[#b8a998] font-light leading-relaxed max-w-3xl">
              {project.summary}
            </p>
          </div>

          {/* Clean Bordered Media Showcase (No Fake Browser Bar) */}
          <div className="relative w-full rounded-2xl overflow-hidden border border-[#e8b975]/15 bg-[#0a0705] shadow-2xl">
            <div className="relative w-full max-h-[500px] overflow-hidden flex items-center justify-center bg-[#0a0705]">
              {project.imageUrl ? (
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain max-h-[500px]"
                />
              ) : (
                <div className="py-20 flex flex-col items-center justify-center text-center px-6">
                  <Globe className="w-8 h-8 text-[#e09132] mb-2" />
                  <p className="font-display text-xl text-[#f5efe6]">{project.title}</p>
                </div>
              )}
            </div>
          </div>

          {/* Key Quantitative Metrics */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#e09132]">
                <TrendingUp className="w-3.5 h-3.5 text-[#f0b351] icon-glow" />
                <span>Measured Impact</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {project.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#1a130e] border border-[#e8b975]/14"
                  >
                    <p className="text-2xl sm:text-3xl font-display font-semibold text-[#f5efe6] tabular-nums">
                      {m.value}
                    </p>
                    <p className="text-xs text-[#b8a998] mt-1">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Deep Description & Architecture */}
          <div className="space-y-4 pt-6 border-t border-[#e8b975]/12">
            <h3 className="text-xl font-display font-medium text-[#f5efe6] flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-[#f0b351] icon-glow" />
              <span>Architecture & Execution</span>
            </h3>
            <p className="text-[#b8a998] font-light leading-relaxed whitespace-pre-line text-sm sm:text-base">
              {project.description}
            </p>
          </div>

          {/* Technologies Used (Clean Unboxed Text) */}
          <div className="space-y-2.5 pt-6 border-t border-[#e8b975]/12">
            <h3 className="text-xs font-medium uppercase tracking-wider text-[#847463] flex items-center gap-2">
              <Code2 className="w-4 h-4 text-[#f0b351] icon-glow" />
              <span>Core Stack & Tooling</span>
            </h3>
            <p className="text-sm text-[#f5efe6] leading-relaxed">
              {project.technologies.join(' · ')}
            </p>
          </div>

          {/* Modal Actions */}
          <div className="pt-6 border-t border-[#e8b975]/12 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-[#b8a998]">
              <span>Client: </span>
              <strong className="text-[#f5efe6] font-medium">{project.client}</strong>
              <span className="mx-2 text-[#847463]">·</span>
              <span>Year: </span>
              <strong className="text-[#f5efe6] font-mono tabular-nums font-medium">{project.year}</strong>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <MagneticElement radius={55} strength={0.3}>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#f5efe6] hover:bg-[#f0b351] text-[#0a0705] text-xs font-semibold transition-colors shadow-lg cursor-pointer whitespace-nowrap"
                  >
                    <span>Visit Live Website</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </MagneticElement>
              )}
              {project.figmaUrl && (
                <MagneticElement radius={55} strength={0.3}>
                  <a
                    href={project.figmaUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#e8b975]/10 hover:bg-[#f0b351] text-[#f5efe6] hover:text-[#0a0705] border border-[#e8b975]/20 hover:border-[#f0b351] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>View Figma Prototype</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </MagneticElement>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
