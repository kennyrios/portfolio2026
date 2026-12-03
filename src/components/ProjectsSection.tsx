import React, { useState } from 'react';
import { RealProject } from '../types/portfolio';
import { REAL_PROJECTS } from '../data/portfolioData';
import { RealProjectCard } from './RealProjectCard';
import { ScrollReveal } from './ScrollReveal';
import { MagneticElement } from './MagneticElement';
import { LayoutGrid, List, ArrowUpRight, FolderGit2, Braces, Globe, Layers, PenTool } from 'lucide-react';
import { useScrollVelocitySkew } from '../hooks/useScrollVelocitySkew';

interface ProjectsSectionProps {
  onSelectProject: (project: RealProject) => void;
}

type FilterCategory = 'All' | 'Web Development' | 'Product & UI/UX' | 'Branding & Packaging';
type ViewMode = 'grid' | 'index';

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<FilterCategory>('All');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const leftColumnSkewRef = useScrollVelocitySkew<HTMLDivElement>({
    strength: 0.03,
    maxSkew: 1.5,
    shiftStrength: 0.28,
    damping: 0.1,
  });
  const rightColumnSkewRef = useScrollVelocitySkew<HTMLDivElement>({
    strength: 0.038,
    maxSkew: 1.85,
    shiftStrength: 0.42,
    damping: 0.09,
  });
  const indexTableSkewRef = useScrollVelocitySkew<HTMLDivElement>({
    strength: 0.022,
    maxSkew: 1.1,
    shiftStrength: 0.2,
    damping: 0.12,
  });

  const filteredProjects = REAL_PROJECTS.filter((p) => {
    if (filter === 'All') return true;
    return p.category === filter;
  });

  const categories: { label: FilterCategory; count: number }[] = [
    { label: 'All', count: REAL_PROJECTS.length },
    { label: 'Web Development', count: REAL_PROJECTS.filter((p) => p.category === 'Web Development').length },
    { label: 'Product & UI/UX', count: REAL_PROJECTS.filter((p) => p.category === 'Product & UI/UX').length },
    { label: 'Branding & Packaging', count: REAL_PROJECTS.filter((p) => p.category === 'Branding & Packaging').length },
  ];

  return (
    <section id="works" className="relative py-28 sm:py-36 px-6 sm:px-10 max-w-7xl mx-auto z-10">
      <ScrollReveal variant="fade-up" duration={650}>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-16 sm:mb-24 pb-10 border-b border-[#e8b975]/15">
          <div className="space-y-3">
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.18em] uppercase text-[#e09132]">
              <FolderGit2 className="w-3.5 h-3.5 stroke-[1.5] text-[#f0b351] icon-glow" />
              <span>Selected Works</span>
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-display font-medium tracking-tight text-[#f5efe6] leading-[1.06] [text-wrap:balance]">
              Featured Works & <span className="italic text-[#f0b351]">Impact</span>
            </h2>
            <p className="text-sm sm:text-base font-light text-[#b8a998] max-w-xl leading-relaxed">
              Enterprise platforms, interactive mapping engines, and digital design systems engineered for scale.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            {/* View Mode Segmented Control */}
            <div className="inline-flex p-1 rounded-xl bg-[#15100c]/85 border border-[#e8b975]/15 backdrop-blur-md">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all whitespace-nowrap shrink-0 ${
                  viewMode === 'grid'
                    ? 'bg-[#f5efe6] text-[#0a0705] font-semibold shadow-sm'
                    : 'text-[#b8a998] hover:text-[#f5efe6]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Staggered</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('index')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all whitespace-nowrap shrink-0 ${
                  viewMode === 'index'
                    ? 'bg-[#f5efe6] text-[#0a0705] font-semibold shadow-sm'
                    : 'text-[#b8a998] hover:text-[#f5efe6]'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Index</span>
              </button>
            </div>

            {/* Interactive Category Filter Bar */}
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#15100c]/85 border border-[#e8b975]/15 backdrop-blur-md">
              {categories.map((cat) => {
                const isActive = filter === cat.label;
                const CatIcon =
                  cat.label === 'Web Development'
                    ? Globe
                    : cat.label === 'Product & UI/UX'
                    ? Layers
                    : cat.label === 'Branding & Packaging'
                    ? PenTool
                    : Braces;
                return (
                  <MagneticElement key={cat.label} radius={45} strength={0.25} innerStrength={0.1}>
                    <button
                      type="button"
                      onClick={() => setFilter(cat.label)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#f5efe6] text-[#0a0705] font-semibold shadow-sm'
                          : 'text-[#b8a998] hover:text-[#f5efe6] hover:bg-[#e8b975]/10'
                      }`}
                    >
                      <CatIcon className={`w-3 h-3 stroke-[1.6] ${isActive ? '' : 'text-[#f0b351]/90 icon-glow'}`} />
                      <span>{cat.label}</span>
                      <span className={`font-mono text-[11px] tabular-nums ${isActive ? 'text-[#5c4328]' : 'text-[#847463]'}`}>
                        {cat.count}
                      </span>
                    </button>
                  </MagneticElement>
                );
              })}
            </div>
          </div>
        </div>
      </ScrollReveal>

      {viewMode === 'grid' && (
        <div className="relative">
          {filteredProjects.length === 1 ? (
            <div className="max-w-xl mx-auto">
              <ScrollReveal variant="fade-up" duration={700}>
                <RealProjectCard
                  project={filteredProjects[0]}
                  onOpenModal={onSelectProject}
                  index={0}
                  columnSpeed={0.05}
                />
              </ScrollReveal>
            </div>
          ) : (
            <div className="flex flex-col md:flex-row items-start justify-between gap-12 md:gap-16 lg:gap-24 xl:gap-28">
              <div
                ref={leftColumnSkewRef}
                className="w-full md:w-[48%] lg:w-[46%] max-w-[500px] flex flex-col space-y-20 sm:space-y-28 lg:space-y-36 will-change-transform"
              >
                {filteredProjects
                  .filter((_, idx) => idx % 2 === 0)
                  .map((project, colIdx) => {
                    const actualIdx = colIdx * 2;
                    const delay = (colIdx * 100) % 300;
                    return (
                      <ScrollReveal
                        key={project.id}
                        variant="fade-up"
                        delay={delay}
                        duration={750}
                        distance={32}
                      >
                        <RealProjectCard
                          project={project}
                          onOpenModal={onSelectProject}
                          index={actualIdx}
                          columnIndex={0}
                          columnSpeed={0.09}
                          className="w-full"
                        />
                      </ScrollReveal>
                    );
                  })}
              </div>

              <div
                ref={rightColumnSkewRef}
                className="w-full md:w-[48%] lg:w-[46%] max-w-[500px] flex flex-col space-y-20 sm:space-y-28 lg:space-y-36 md:pt-28 lg:pt-40 xl:pt-48 will-change-transform"
              >
                {filteredProjects
                  .filter((_, idx) => idx % 2 !== 0)
                  .map((project, colIdx) => {
                    const actualIdx = colIdx * 2 + 1;
                    const delay = (colIdx * 100 + 80) % 300;
                    return (
                      <ScrollReveal
                        key={project.id}
                        variant="fade-up"
                        delay={delay}
                        duration={750}
                        distance={32}
                      >
                        <RealProjectCard
                          project={project}
                          onOpenModal={onSelectProject}
                          index={actualIdx}
                          columnIndex={1}
                          columnSpeed={-0.08}
                          className="w-full"
                        />
                      </ScrollReveal>
                    );
                  })}
              </div>
            </div>
          )}
        </div>
      )}

      {viewMode === 'index' && (
        <div
          ref={indexTableSkewRef}
          className="border border-[#e8b975]/15 bg-[#15100c]/85 rounded-2xl overflow-hidden backdrop-blur-md divide-y divide-[#e8b975]/10 will-change-transform"
        >
          <div className="hidden md:grid grid-cols-12 gap-4 px-8 py-4 bg-[#1c150f]/70 text-xs font-medium uppercase tracking-wider text-[#847463]">
            <div className="col-span-1">No.</div>
            <div className="col-span-4">Project & Client</div>
            <div className="col-span-3">Discipline</div>
            <div className="col-span-2">Year & Location</div>
            <div className="col-span-2 text-right">Action</div>
          </div>

          {filteredProjects.map((project, idx) => {
            const number = String(idx + 1).padStart(2, '0');
            return (
              <div
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="group relative grid grid-cols-1 md:grid-cols-12 gap-4 px-6 sm:px-8 py-5 sm:py-6 items-center hover:bg-[#e8b975]/[0.04] transition-colors cursor-pointer"
              >
                <div className="md:col-span-1 font-mono text-xs tabular-nums text-[#847463] group-hover:text-[#f0b351] transition-colors">
                  {number}
                </div>

                <div className="md:col-span-4 space-y-1">
                  <h4 className="text-xl font-display font-medium text-[#f5efe6] group-hover:text-[#f0b351] transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-xs text-[#b8a998]">
                    {project.client}
                  </p>
                </div>

                <div className="md:col-span-3 space-y-1">
                  <p className="text-xs font-medium text-[#f5efe6]">
                    {project.category}
                  </p>
                  <p className="text-xs text-[#847463] truncate">
                    {project.technologies.slice(0, 3).join(' · ')}
                  </p>
                </div>

                <div className="md:col-span-2 text-xs text-[#b8a998]">
                  <p className="font-mono tabular-nums text-[#f5efe6]">{project.year}</p>
                  <p className="text-[#847463]">{project.location}</p>
                </div>

                <div className="md:col-span-2 flex items-center justify-start md:justify-end">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#e09132] group-hover:text-[#f0b351] transition-colors whitespace-nowrap">
                    <span>Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
