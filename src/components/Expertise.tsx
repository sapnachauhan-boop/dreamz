import React, { useState } from 'react';
import { 
  Code2, 
  Workflow, 
  ShieldCheck, 
  LayoutDashboard, 
  Database, 
  GraduationCap, 
  CheckCircle2, 
  Sparkles, 
  Copy, 
  Check, 
  Terminal, 
  Layers,
  ChevronRight
} from 'lucide-react';
import { expertiseAreas } from '../data/portfolioData';

const iconMap: Record<string, React.ElementType> = {
  Code2,
  Workflow,
  ShieldCheck,
  LayoutDashboard,
  Database,
  GraduationCap
};

export const Expertise: React.FC = () => {
  const [selectedSnippetId, setSelectedSnippetId] = useState<string>('apex-triggers');
  const [copied, setCopied] = useState(false);

  const activeArea = expertiseAreas.find(a => a.id === selectedSnippetId) || expertiseAreas[0];

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="expertise" className="py-20 relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Core Technical Pillars</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Areas of <span className="salesforce-gradient-text">Expertise</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-400">
            Comprehensive proficiency across Salesforce development, platform automation, enterprise security, and engineering education.
          </p>
        </div>

        {/* 6 Core Expertise Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {expertiseAreas.map((area, idx) => {
            const Icon = iconMap[area.iconName] || Code2;
            const isSelected = selectedSnippetId === area.id;

            return (
              <div
                key={area.id}
                id={`expertise-card-${area.id}`}
                onClick={() => setSelectedSnippetId(area.id)}
                className={`rounded-2xl p-6 glass-card glass-card-hover border transition-all cursor-pointer flex flex-col justify-between group ${
                  isSelected 
                    ? 'border-sky-500/50 bg-slate-900/90 ring-1 ring-sky-500/30' 
                    : 'border-slate-800/90 hover:border-sky-500/30'
                }`}
              >
                <div>
                  {/* Card Header: Number & Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400 group-hover:scale-105 group-hover:bg-sky-500/20 transition-all">
                      <Icon className="w-6 h-6 text-sky-400" />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-500 px-2 py-1 rounded bg-slate-900 border border-slate-800">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-white group-hover:text-sky-300 transition-colors mb-2">
                    {area.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
                    {area.summary}
                  </p>

                  {/* Details Bullet List */}
                  <ul className="space-y-2 mb-5">
                    {area.details.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2 text-xs text-slate-300 leading-normal">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  {/* Tech Tags */}
                  <div className="pt-4 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                    {area.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-800/80 text-slate-300 border border-slate-700/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Interactive Tab Indicator */}
                  {area.codeSnippet && (
                    <div className="mt-3 flex items-center justify-between text-[11px] text-sky-400 font-semibold pt-1">
                      <span className="flex items-center gap-1">
                        <Terminal className="w-3 h-3" />
                        <span>Click to view code pattern</span>
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Code & Architecture Deep-Dive Interactive Showcase */}
        {activeArea && activeArea.codeSnippet && (
          <div className="mt-14 rounded-2xl glass-card border border-sky-500/30 overflow-hidden shadow-2xl">
            <div className="bg-slate-900/90 px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="h-4 w-px bg-slate-700" />
                <span className="text-xs font-mono font-semibold text-sky-300">
                  {activeArea.title} — {activeArea.codeSnippet.caption}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopy(activeArea.codeSnippet?.code || '')}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-all cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Snippet</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="p-6 bg-slate-950/90 font-mono text-xs sm:text-sm text-slate-200 overflow-x-auto">
              <pre className="leading-relaxed">
                <code>{activeArea.codeSnippet.code}</code>
              </pre>
            </div>

            <div className="bg-slate-900/60 px-6 py-3 border-t border-slate-800/80 text-xs text-slate-400 flex flex-wrap items-center justify-between gap-2">
              <span>Best practices enforced: Bulkification, SOQL governor limit protection, Null safety, and OOP design.</span>
              <span className="text-sky-400 font-semibold">Author: Sapna Chauhan</span>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
