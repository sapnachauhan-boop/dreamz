import React from 'react';
import { 
  X, 
  Printer, 
  Download, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Award, 
  CheckCircle2, 
  Briefcase, 
  GraduationCap, 
  Code2, 
  Workflow, 
  ShieldCheck,
  Building2,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { personalDetails, certifications, experienceData, expertiseAreas } from '../data/portfolioData';
import { SalesforceCloudLogo, SalesforceCertBadge, TrailheadLogo } from './SalesforceLogos';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div 
      id="resume-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
    >
      <div 
        id="resume-modal-container"
        className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100"
      >
        
        {/* Modal Header Actions */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold text-sky-400">
            <SalesforceCloudLogo className="w-4 h-3.5" />
            <span>Curriculum Vitae — {personalDetails.fullName}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="resume-print-btn"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
              title="Print Resume"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>

            <button
              id="resume-close-btn"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Resume Content */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 bg-slate-900">
          
          {/* Resume Header */}
          <div className="border-b border-slate-800 pb-6">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {personalDetails.fullName}
                </h1>
                <p className="text-sm sm:text-base font-semibold text-sky-400 mt-0.5 flex items-center gap-1.5">
                  <SalesforceCloudLogo className="w-4 h-3" />
                  <span>{personalDetails.title}</span>
                </p>
              </div>
              <div className="hidden sm:flex items-center -space-x-2 p-1.5 bg-slate-950 rounded-xl border border-slate-800">
                <SalesforceCertBadge certId="pdi" size="sm" />
                <SalesforceCertBadge certId="admin" size="sm" />
                <SalesforceCertBadge certId="app-builder" size="sm" />
              </div>
            </div>
            
            <div className="flex flex-wrap gap-y-2 gap-x-5 mt-3 text-xs text-slate-300">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                {personalDetails.location}
              </span>
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-sky-400" />
                {personalDetails.primaryEmail}
              </span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-sky-400" />
                {personalDetails.phone}
              </span>
              <span className="flex items-center gap-1">
                <Linkedin className="w-3.5 h-3.5 text-sky-400" />
                linkedin.com/in/Sapna-Chauhan
              </span>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Professional Summary</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {personalDetails.bio}
            </p>
          </div>

          {/* 5 Salesforce Certifications & Trailhead */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
              <SalesforceCloudLogo className="w-3.5 h-3" />
              <span>Salesforce Certifications & Trailhead Achievements</span>
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {certifications.map((cert) => (
                <div key={cert.id} className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 flex items-center gap-3 justify-between">
                  <div className="flex items-center gap-2.5">
                    <SalesforceCertBadge certId={cert.id} size="sm" className="shrink-0" />
                    <div>
                      <span className="text-xs font-bold text-white block">{cert.name}</span>
                      <span className="text-[11px] text-slate-400 font-mono">ID: {cert.credentialId}</span>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-400 shrink-0">Verified</span>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <TrailheadLogo className="w-5 h-5 shrink-0" />
                <span>Trailhead Rank: <strong>{personalDetails.trailheadRank}</strong> • <strong>28,000+ Points</strong> • 54 Badges</span>
              </span>
              <span className="text-slate-400 hidden sm:inline">Trailblazer Community</span>
            </div>
          </div>

          {/* Technical Skills & Expertise */}
          <div className="space-y-2.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5" />
              <span>Core Technical Skills</span>
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 space-y-1">
                <span className="font-bold text-slate-200">Apex & Development:</span>
                <p className="text-slate-400">Apex Classes, Bulkified Triggers, Batch Apex, Queueable, SOQL/SOSL, Visualforce, LWC, Unit Testing (Asserts).</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 space-y-1">
                <span className="font-bold text-slate-200">Process Automation:</span>
                <p className="text-slate-400">Lightning Flow (Screen & Record-Triggered), Approval Processes, Workflow Migration, Email Alerts.</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 space-y-1">
                <span className="font-bold text-slate-200">Data & Security Governance:</span>
                <p className="text-slate-400">OWD, Role Hierarchy, Sharing Rules, Permission Sets, FLS, Duplicate Management, Validation Rules.</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 space-y-1">
                <span className="font-bold text-slate-200">Sales Ops & Analytics:</span>
                <p className="text-slate-400">Lightning App Builder, Executive Dashboards, Matrix & Joined Reports, Custom Metadata, Order Lifecycle.</p>
              </div>
            </div>
          </div>

          {/* Professional Experience */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Work & Academic Experience</span>
            </h2>

            <div className="space-y-4">
              {experienceData.map((exp) => (
                <div key={exp.id} className="space-y-1.5 border-l-2 border-slate-700 pl-4">
                  <div className="flex flex-wrap items-center justify-between">
                    <h3 className="text-sm font-bold text-white">{exp.role}</h3>
                    <span className="text-xs text-sky-400 font-medium">{exp.period}</span>
                  </div>
                  <p className="text-xs text-slate-400">{exp.organization} • {exp.location}</p>
                  
                  <ul className="space-y-1 pt-1">
                    {exp.highlights.map((h, hIdx) => (
                      <li key={hIdx} className="text-xs text-slate-300 flex items-start gap-1.5">
                        <span className="text-sky-400 font-bold">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Background */}
          <div className="space-y-2 pt-2 border-t border-slate-800">
            <h2 className="text-xs font-bold uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Education & Institutional Affiliation</span>
            </h2>
            <div className="flex items-center justify-between text-xs">
              <div>
                <p className="font-bold text-white">Teaching Assistant & Salesforce Educator</p>
                <p className="text-slate-400">JECRC University, Jaipur, Rajasthan, India</p>
              </div>
              <span className="text-slate-400 font-medium">Aug 2025 – Present</span>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-slate-950 px-6 py-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>Sapna Chauhan • {personalDetails.primaryEmail}</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-semibold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
