import React, { useState } from 'react';
import { 
  FolderGit2, 
  Sparkles, 
  CheckCircle2, 
  Layers, 
  TrendingUp, 
  Code2, 
  Workflow, 
  ShieldCheck, 
  ArrowUpRight 
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const categories = ['All', 'Apex & LWC', 'Flow & Automation', 'Data & Security'];

  const filteredProjects = activeFilter === 'All' 
    ? projectsData 
    : projectsData.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-20 bg-slate-900/40 relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20 mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Implementation Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Salesforce Solutions & <span className="salesforce-gradient-text">Architectures</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-400">
            Real-world enterprise and educational Salesforce implementations emphasizing governor limit safety, automated business flows, and data security.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`filter-btn-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeFilter === cat
                  ? 'bg-sky-500 text-white shadow-md shadow-sky-500/25'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              className="rounded-2xl p-6 sm:p-7 glass-card glass-card-hover border border-slate-800 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                
                {/* Category & Badge */}
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20">
                    {project.category}
                  </span>
                  <span className="text-xs text-slate-500 flex items-center gap-1 font-mono">
                    <Sparkles className="w-3 h-3 text-sky-400" />
                    Production Architecture
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white group-hover:text-sky-300 transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {project.description}
                </p>

                {/* Business Impact Box */}
                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-sky-500/20 text-xs text-slate-300 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-sky-400">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>Business & Operational Outcome</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed pl-5">
                    {project.businessImpact}
                  </p>
                </div>

                {/* Key Features */}
                <div className="space-y-2 pt-1">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Key Solution Architecture:
                  </span>
                  <ul className="space-y-1.5">
                    {project.keyFeatures.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Tech Stack Footer */}
              <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                {project.techStack.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-900 text-slate-300 border border-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
