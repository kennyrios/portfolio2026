import React from 'react';
import { TECHNICAL_CAPABILITIES_MATRIX } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';
import { Cpu, Code2, Database, Blocks, Webhook, Layout } from 'lucide-react';

const DOMAIN_ICONS = [Code2, Cpu, Database, Blocks, Webhook, Layout];

export const TechnicalCapabilitiesMatrix: React.FC = () => {
  return (
    <div id="capabilities" className="space-y-8">
      <ScrollReveal variant="fade-up" duration={650}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#e8b975]/15">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#e09132] mb-2">
              <Cpu className="w-3.5 h-3.5 stroke-[1.5] text-[#f0b351] icon-glow" />
              <span>Core Competencies</span>
            </p>
            <h3 className="text-3xl sm:text-4xl font-display font-medium tracking-tight text-[#f5efe6]">
              Technical Capabilities <span className="italic text-[#f0b351]">Matrix</span>
            </h3>
          </div>
          <p className="text-xs text-[#b8a998]">
            Full-Stack Engineering · AI-Assisted Workflows · APIs & CMS Architecture
          </p>
        </div>
      </ScrollReveal>

      {/* Desktop & Tablet Matrix Table View */}
      <ScrollReveal variant="fade-up" delay={120} duration={750} distance={30}>
        <div className="hidden md:block overflow-hidden rounded-2xl border border-[#e8b975]/14 bg-[#15100c]/85 backdrop-blur-md shadow-2xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#e8b975]/14 bg-[#1c150f]/60 text-xs font-medium uppercase tracking-wider text-[#847463]">
                <th scope="col" className="py-4 px-6 font-medium w-[26%]">
                  Domain
                </th>
                <th scope="col" className="py-4 px-6 font-medium w-[42%]">
                  Focus
                </th>
                <th scope="col" className="py-4 px-6 font-medium w-[32%]">
                  Core Toolkit & Implementation
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e8b975]/10 text-sm">
              {TECHNICAL_CAPABILITIES_MATRIX.map((row, rIdx) => {
                const DomainIcon = DOMAIN_ICONS[rIdx % DOMAIN_ICONS.length];
                return (
                  <tr
                    key={row.domain}
                    className="hover:bg-[#e8b975]/[0.04] transition-colors duration-150 group"
                  >
                    <td className="py-6 px-6 align-top">
                      <div className="flex items-start gap-2.5">
                        <DomainIcon className="w-4 h-4 stroke-[1.4] text-[#f0b351] icon-glow transition-colors mt-1.5 shrink-0" />
                        <span className="font-display font-medium text-[#f5efe6] text-xl group-hover:text-[#f0b351] transition-colors">
                          {row.domain}
                        </span>
                      </div>
                    </td>

                    <td className="py-6 px-6 align-top text-[#b8a998] font-light leading-relaxed text-[13.5px]">
                      {row.focus}
                    </td>

                    <td className="py-6 px-6 align-top text-[#b8a998] text-[13.5px] leading-relaxed">
                      {row.toolkit.map((item, idx) => (
                        <React.Fragment key={item.text}>
                          {item.isPrimary ? (
                            <strong className="font-semibold text-[#f5efe6]">
                              {item.text}
                            </strong>
                          ) : (
                            <span className="text-[#b8a998] font-light">
                              {item.text}
                            </span>
                          )}
                          {idx < row.toolkit.length - 1 && (
                            <span className="text-[#847463] font-light mr-1.5">, </span>
                          )}
                        </React.Fragment>
                      ))}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </ScrollReveal>

      {/* Mobile Stacked View */}
      <div className="md:hidden space-y-4">
        {TECHNICAL_CAPABILITIES_MATRIX.map((row, idx) => {
          const DomainIcon = DOMAIN_ICONS[idx % DOMAIN_ICONS.length];
          return (
            <ScrollReveal
              key={row.domain}
              variant="fade-up"
              delay={idx * 80}
              duration={600}
              distance={20}
            >
              <div className="p-6 bg-[#15100c]/85 border border-[#e8b975]/14 rounded-2xl space-y-3.5 shadow-md">
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#e09132] block mb-1">
                    Domain
                  </span>
                  <h4 className="flex items-center gap-2 font-display font-medium text-[#f5efe6] text-xl">
                    <DomainIcon className="w-4 h-4 stroke-[1.4] text-[#f0b351] icon-glow shrink-0" />
                    <span>{row.domain}</span>
                  </h4>
                </div>

                <div>
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#847463] block mb-1">
                    Focus
                  </span>
                  <p className="text-xs text-[#b8a998] font-light leading-relaxed">
                    {row.focus}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#e8b975]/10">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#847463] block mb-1">
                    Toolkit
                  </span>
                  <p className="text-xs leading-relaxed text-[#b8a998]">
                    {row.toolkit.map((item, tIdx) => (
                      <React.Fragment key={item.text}>
                        <span className={item.isPrimary ? 'text-[#f5efe6] font-medium' : 'text-[#b8a998]'}>
                          {item.text}
                        </span>
                        {tIdx < row.toolkit.length - 1 && (
                          <span className="text-[#847463] mx-1.5">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </div>
  );
};
