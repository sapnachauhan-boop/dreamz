import React from 'react';
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  GraduationCap, 
  CheckCircle2, 
  Sparkles, 
  Building2, 
  Server, 
  ArrowUpRight
} from 'lucide-react';
import { experienceData } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-slate-900/40 relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20 mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Work & Academic <span className="salesforce-gradient-text">Experience</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-400">
            A vertical timeline showcasing teaching leadership at JECRC University, Salesforce development, and IT systems engineering.
          </p>
        </div>

        {/* Vertical Timeline Container */}
        <div className="max-w-4xl mx-auto relative">
          
          {/* Vertical central line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-sky-500 via-blue-600 to-slate-800 -translate-x-1/2 hidden sm:block" />
          <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-gradient-to-b from-sky-500 via-blue-600 to-slate-800 -translate-x-1/2 sm:hidden" />

          <div className="space-y-12 sm:space-y-16">
            {experienceData.map((exp, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div 
                  key={exp.id} 
                  id={`exp-item-${exp.id}`}
                  className="relative flex flex-col sm:flex-row items-start group"
                >
                  {/* Center Node / Dot */}
                  <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 top-1.5 z-10">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${
                      exp.isCurrent 
                        ? 'bg-sky-500 border-white text-white shadow-lg shadow-sky-500/50 scale-110' 
                        : 'bg-slate-900 border-sky-500/60 text-sky-400 group-hover:border-sky-400 group-hover:bg-slate-800'
                    }`}>
                      {exp.type === 'Education & Mentorship' ? (
                        <GraduationCap className="w-4 h-4" />
                      ) : exp.type === 'Salesforce Engineering' ? (
                        <Sparkles className="w-4 h-4" />
                      ) : (
                        <Server className="w-4 h-4" />
                      )}
                    </div>
                  </div>

                  {/* Left or Right Content Box depending on index */}
                  <div className={`w-full sm:w-1/2 pl-14 sm:pl-0 ${
                    isEven ? 'sm:pr-12 sm:text-right' : 'sm:pl-12 sm:ml-auto'
                  }`}>
                    <div className="p-6 sm:p-7 rounded-2xl glass-card glass-card-hover border border-slate-800 space-y-4">
                      
                      {/* Top Meta Badges */}
                      <div className={`flex flex-wrap items-center gap-2 ${
                        isEven ? 'sm:justify-end' : 'justify-start'
                      }`}>
                        {exp.isCurrent && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                            Current Role
                          </span>
                        )}
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-sky-500/10 text-sky-300 border border-sky-500/20">
                          {exp.type}
                        </span>
                      </div>

                      {/* Role & Org */}
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-sky-300 transition-colors">
                          {exp.role}
                        </h3>
                        <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs sm:text-sm text-slate-400 font-medium ${
                          isEven ? 'sm:justify-end' : 'justify-start'
                        }`}>
                          <span className="text-sky-400 font-semibold flex items-center gap-1">
                            <Building2 className="w-3.5 h-3.5" />
                            {exp.organization}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-slate-500" />
                            {exp.period}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-500" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      {/* Highlights */}
                      <ul className={`space-y-2.5 pt-1 text-left`}>
                        {exp.highlights.map((item, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech Chips */}
                      <div className={`pt-3 border-t border-slate-800/80 flex flex-wrap gap-1.5 ${
                        isEven ? 'sm:justify-end' : 'justify-start'
                      }`}>
                        {exp.technologies.map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-800/90 text-slate-300 border border-slate-700/60"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
