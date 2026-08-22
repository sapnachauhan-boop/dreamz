import React from 'react';
import { 
  Code2, 
  Workflow, 
  ShieldCheck, 
  GraduationCap, 
  Server, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight,
  FileText,
  MapPin,
  Mail,
  Phone
} from 'lucide-react';
import { personalDetails } from '../data/portfolioData';

interface AboutProps {
  onOpenResume: () => void;
  onNavigate: (sectionId: string) => void;
}

export const About: React.FC<AboutProps> = ({ onOpenResume, onNavigate }) => {
  const pillars = [
    {
      icon: Code2,
      title: "Apex & Component Engineering",
      color: "text-sky-400",
      bg: "bg-sky-500/10 border-sky-500/20",
      desc: "Deep proficiency in Apex, Trigger Handlers, Visualforce, and modern Lightning Web Components with strict governor limit adherence."
    },
    {
      icon: Workflow,
      title: "Flow & Process Automation",
      color: "text-blue-400",
      bg: "bg-blue-500/10 border-blue-500/20",
      desc: "End-to-end automation via Record-Triggered Flows, Screen Flows, Multi-Tier Approval Processes, and custom operational Dashboards."
    },
    {
      icon: ShieldCheck,
      title: "Data Security & Governance",
      color: "text-emerald-400",
      bg: "bg-emerald-500/10 border-emerald-500/20",
      desc: "Zero-trust architecture with OWD, Granular Sharing Rules, Role Hierarchies, Permission Sets, and enterprise-level Data Hygiene."
    },
    {
      icon: GraduationCap,
      title: "Academic Mentorship at JECRC",
      color: "text-amber-400",
      bg: "bg-amber-500/10 border-amber-500/20",
      desc: "Guiding 120+ B.Tech engineering students at JECRC University in Jaipur through hands-on labs and Trailhead pathways."
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-900/40 relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>About Sapna Chauhan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Bridging <span className="salesforce-gradient-text">Salesforce Architecture</span> & Developer Education
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-400">
            A developer who builds scalable platform solutions and mentors the next generation of cloud engineers.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Bio Card */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl glass-card border border-slate-800 space-y-5">
              
              <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
                <span>Passionate Salesforce Developer & Academic Mentor</span>
              </h3>

              {/* Exact Bio narrative from prompt */}
              <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
                <strong className="text-white font-semibold">Sapna Chauhan</strong> is a Salesforce Certified Developer with a strong foundation in <span className="text-sky-400 font-medium">Apex, Triggers, Visualforce, and Lightning Components</span>. She is proficient in configuring <span className="text-sky-400 font-medium">Salesforce Lightning Flow, Workflow Rules, Approval Processes, Reports, and Dashboards</span> to support sales operations.
              </p>

              <p className="text-slate-300 leading-relaxed text-base">
                She has extensive experience managing Salesforce <span className="text-emerald-400 font-medium">data quality, data visibility, and data security</span>, ensuring compliance with strict enterprise sharing architectures. Currently, she serves as a <span className="text-amber-400 font-semibold">Teaching Assistant at JECRC University in Jaipur</span>, actively mentoring B.Tech students on the Salesforce platform.
              </p>

              <p className="text-slate-400 leading-relaxed text-sm">
                Her diverse technical background spans <span className="text-slate-200">IT network support, academic data systems in education, and production Salesforce development</span> — giving her a holistic perspective on software reliability, data modeling, and user enablement.
              </p>

              {/* Key Competency Bullet Points */}
              <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>Apex & Trigger Handler Patterns</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>Lightning Flow & Dynamic Forms</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>OWD, Sharing Rules & FLS</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Sales Ops Dashboards & SOQL</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                <button
                  id="about-view-resume-btn"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-sky-500 hover:bg-sky-400 text-white shadow-md shadow-sky-500/20 transition-all cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>View Structured Resume</span>
                </button>
                <button
                  id="about-contact-btn"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all cursor-pointer"
                >
                  <span>Connect Directly</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </button>
              </div>

            </div>
          </div>

          {/* Right 4 Pillars Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div 
                  key={idx}
                  className="p-5 rounded-2xl glass-card glass-card-hover border border-slate-800 space-y-2 group"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl ${pillar.bg} border flex items-center justify-center ${pillar.color} shrink-0 group-hover:scale-105 transition-transform`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-white text-base group-hover:text-sky-300 transition-colors">
                      {pillar.title}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed pl-1">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
