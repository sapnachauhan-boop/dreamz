import React from 'react';
import { 
  GraduationCap, 
  Users, 
  Clock, 
  Award, 
  CheckCircle2, 
  BookOpen, 
  Sparkles, 
  Lightbulb,
  Building2,
  Calendar
} from 'lucide-react';
import { teachingMetrics, curriculumTopics } from '../data/portfolioData';

const iconMap: Record<string, React.ElementType> = {
  Users,
  Clock,
  Award,
  CheckCircle2
};

export const TeachingImpact: React.FC = () => {
  return (
    <section id="teaching" className="py-20 relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Leadership</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Teaching & Mentoring at <span className="text-amber-400">JECRC University</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-400">
            Inspiring and coaching over 120+ B.Tech engineering students in Jaipur, India through rigorous hands-on Salesforce development labs and Trailhead enablement.
          </p>
        </div>

        {/* Teaching Metrics 4-Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {teachingMetrics.map((metric, idx) => {
            const Icon = iconMap[metric.icon] || Award;
            return (
              <div 
                key={idx}
                className="p-6 rounded-2xl glass-card border border-slate-800 text-center space-y-2 group hover:border-amber-500/30 transition-all"
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-105 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-3xl font-extrabold text-white tracking-tight pt-1">
                  {metric.value}
                </div>
                <div className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                  {metric.label}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {metric.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Curriculum & Laboratory Syllabus Breakdown */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-sky-400" />
                <span>Salesforce B.Tech Practical Curriculum</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Structured instructional modules designed and taught during laboratory practicals.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {curriculumTopics.map((topic, tIdx) => (
              <div 
                key={tIdx}
                className="p-6 rounded-2xl glass-card border border-slate-800 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h4 className="font-bold text-white text-base text-sky-300">
                    {topic.module}
                  </h4>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                    {topic.duration}
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Core Concepts Taught:
                  </span>
                  <ul className="space-y-1.5">
                    {topic.learningOutcomes.map((outcome, oIdx) => (
                      <li key={oIdx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-amber-500/20 text-xs">
                  <span className="font-semibold text-amber-400 block mb-1">
                    Hands-on Lab Assignment:
                  </span>
                  <p className="text-slate-300 leading-relaxed">
                    {topic.handsOnLab}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Teaching Philosophy Callout */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-sky-950/60 via-slate-900/80 to-amber-950/40 border border-slate-800 flex flex-col md:flex-row items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
            <Lightbulb className="w-8 h-8" />
          </div>
          <div className="space-y-1 text-center md:text-left flex-1">
            <h4 className="text-lg font-bold text-white">
              "Mastering Salesforce by Building Real-World Solutions"
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Sapna combines theoretical multi-tenant architecture fundamentals with gamified Trailhead tracks and production-grade Apex/Flow labs, ensuring every student graduates with deployable skills and verified credentials.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
