import React, { useState } from 'react';
import { 
  Award, 
  Mountain, 
  Flame, 
  CheckCircle2, 
  ArrowRight, 
  FileText, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Sparkles, 
  GraduationCap, 
  Code2, 
  Layers,
  ChevronDown,
  Terminal,
  Copy,
  Check,
  Zap,
  ShieldCheck,
  Workflow,
  Cpu
} from 'lucide-react';
import { personalDetails, certifications } from '../data/portfolioData';
import { SalesforceCloudLogo, SalesforceCertBadge, TrailheadLogo } from './SalesforceLogos';

interface HeroProps {
  onOpenResume: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'visual' | 'code' | 'crests'>('visual');
  const [copiedCode, setCopiedCode] = useState(false);

  const sampleApexCode = `// Apex Trigger Handler for Enterprise Opportunity Pipeline
public with sharing class OpportunityTriggerHandler {
    public static void handleBeforeUpdate(
        List<Opportunity> newOpps, 
        Map<Id, Opportunity> oldOppMap
    ) {
        // Enforce enterprise data governance & automated discount limits
        List<Opportunity> highValueOpps = new List<Opportunity>();
        for (Opportunity opp : newOpps) {
            Opportunity oldOpp = oldOppMap.get(opp.Id);
            if (opp.Amount > 100000 && opp.StageName != oldOpp.StageName) {
                highValueOpps.add(opp);
            }
        }
        if (!highValueOpps.isEmpty()) {
            SecurityAuditService.logAuditRecord(highValueOpps);
        }
    }
}`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(sampleApexCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section 
      id="hero"
      className="relative min-h-[95vh] pt-32 pb-16 md:pt-40 md:pb-24 flex items-center justify-center overflow-hidden"
    >
      {/* Background ambient Salesforce blue & violet glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-sky-500/15 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse" />
      <div className="absolute top-1/3 right-4 w-[400px] h-[400px] bg-blue-600/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-4 w-[350px] h-[350px] bg-indigo-500/15 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Background technical grid texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Headline, Subheadline & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Status Pill with Official Salesforce Cloud Logo */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-bold bg-sky-500/15 border border-sky-400/40 text-sky-300 shadow-lg shadow-sky-500/15">
              <SalesforceCloudLogo className="w-4 h-3.5 shrink-0" />
              <span>Salesforce Certified Developer & Academic Mentor</span>
              <span className="flex h-2 w-2 relative ml-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400"></span>
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Building scalable solutions on the <span className="salesforce-gradient-text">Salesforce Platform</span> — and mentoring future Trailblazers.
            </h1>

            {/* Subheadline Highlight */}
            <p className="text-base sm:text-lg md:text-xl font-medium text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              <span className="text-sky-300 font-semibold">Salesforce Certified Developer</span> | <span className="text-amber-400 font-semibold">Trailhead Mountaineer with 28K+ Points</span> | <span className="text-emerald-400 font-semibold">Teaching Assistant at JECRC University</span>
            </p>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center lg:text-left">
                <div className="text-xl sm:text-2xl font-black text-white flex items-center justify-center lg:justify-start gap-1">
                  <span>5</span>
                  <SalesforceCloudLogo className="w-4 h-3 text-sky-400" />
                </div>
                <p className="text-[11px] text-slate-400 font-medium mt-0.5">Certifications</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center lg:text-left">
                <div className="text-xl sm:text-2xl font-black text-amber-400 flex items-center justify-center lg:justify-start gap-1">
                  <span>28K+</span>
                  <TrailheadLogo className="w-4 h-4" />
                </div>
                <p className="text-[11px] text-slate-400 font-medium mt-0.5">Trailhead Pts</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center lg:text-left">
                <div className="text-xl sm:text-2xl font-black text-emerald-400">
                  <span>120+</span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium mt-0.5">Students Mentored</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center lg:text-left">
                <div className="text-xl sm:text-2xl font-black text-sky-400 flex items-center justify-center lg:justify-start gap-1">
                  <span>54+</span>
                  <Flame className="w-4 h-4 text-amber-400" />
                </div>
                <p className="text-[11px] text-slate-400 font-medium mt-0.5">Badges Earned</p>
              </div>
            </div>

            {/* Quick Details Chips */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-4 text-xs sm:text-sm text-slate-400">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{personalDetails.location}</span>
              </div>
              <span className="hidden sm:inline text-slate-700">•</span>
              <div className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>JECRC University (Jaipur)</span>
              </div>
              <span className="hidden sm:inline text-slate-700">•</span>
              <div className="flex items-center gap-1.5">
                <Code2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Apex • Flows • LWC • Security Architecture</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-1">
              <button
                id="hero-cta-expertise"
                onClick={() => onNavigate('syllabus')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base text-white bg-gradient-to-r from-sky-500 via-sky-600 to-blue-600 hover:from-sky-400 hover:to-blue-500 shadow-xl shadow-sky-500/30 transition-all cursor-pointer hover:shadow-sky-500/50 hover:-translate-y-0.5"
              >
                <span>View 2025/26 Course Syllabus</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-cta-expertise-2"
                onClick={() => onNavigate('expertise')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-sky-500/40 transition-all cursor-pointer shadow-md"
              >
                <Code2 className="w-4 h-4 text-sky-400" />
                <span>Expertise & Projects</span>
              </button>

              <button
                id="hero-cta-resume"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl font-semibold text-sm text-slate-300 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4 text-sky-400" />
                <span className="hidden sm:inline">Resume</span>
              </button>
            </div>

            {/* Contact Direct Strip */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-slate-400">
              <a 
                href={`mailto:${personalDetails.primaryEmail}`}
                className="flex items-center gap-1.5 hover:text-sky-400 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-slate-500" />
                <span>{personalDetails.primaryEmail}</span>
              </a>
              <span className="text-slate-700">•</span>
              <a 
                href={`tel:${personalDetails.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-1.5 hover:text-sky-400 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-slate-500" />
                <span>{personalDetails.phone}</span>
              </a>
            </div>

          </div>

          {/* Right Column: Salesforce Developer Visual Showcase & Interactive Studio */}
          <div className="lg:col-span-5 flex justify-center w-full">
            <div 
              id="hero-developer-showcase"
              className="w-full max-w-lg rounded-2xl glass-card border border-sky-500/30 p-4 sm:p-5 relative shadow-2xl shadow-sky-950/60 overflow-hidden"
            >
              {/* Decorative top accent gradient bar */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-sky-400 via-blue-500 to-amber-400" />

              {/* Showcase Tab Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
                  <button
                    onClick={() => setActiveTab('visual')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                      activeTab === 'visual'
                        ? 'bg-sky-500 text-white shadow-md shadow-sky-500/30'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <SalesforceCloudLogo className="w-3.5 h-3" />
                    <span>Developer Visual</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('code')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                      activeTab === 'code'
                        ? 'bg-sky-500 text-white shadow-md shadow-sky-500/30'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    <span>Apex Code</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('crests')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                      activeTab === 'crests'
                        ? 'bg-sky-500 text-white shadow-md shadow-sky-500/30'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Award className="w-3.5 h-3.5" />
                    <span>5x Badges</span>
                  </button>
                </div>

                <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  <span>Active</span>
                </div>
              </div>

              {/* TAB 1: Salesforce Developer Visual Spotlight (User Requested Image) */}
              {activeTab === 'visual' && (
                <div className="mt-4 space-y-4 animate-in fade-in duration-300">
                  {/* Hero Developer Image Container */}
                  <div className="relative rounded-xl overflow-hidden border border-sky-500/30 group shadow-lg">
                    {/* The exact Salesforce developer image requested by user */}
                    <img 
                      src="https://www.salesforce.com/blog/wp-content/uploads/sites/2/2024/02/2024-01-360Blog-MustHaveSkill-1500x844-1.png"
                      alt="Salesforce Developer Skills & Ecosystem - Sapna Chauhan"
                      className="w-full h-52 sm:h-56 object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />

                    {/* Gradient Overlay for high-end cinematic feel */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent pointer-events-none" />

                    {/* Floating Top Badge: Salesforce Official Partner / Developer */}
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-slate-950/85 backdrop-blur-md border border-sky-500/40 flex items-center gap-1.5 shadow-md">
                      <SalesforceCloudLogo className="w-4 h-3.5" />
                      <span className="text-[11px] font-extrabold text-sky-300 uppercase tracking-wider">
                        Salesforce Developer
                      </span>
                    </div>

                    {/* Floating Top Right: Trailhead Rank Badge */}
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-amber-950/85 backdrop-blur-md border border-amber-500/40 flex items-center gap-1.5 shadow-md">
                      <TrailheadLogo className="w-4 h-4" />
                      <span className="text-[11px] font-bold text-amber-300">
                        Mountaineer
                      </span>
                    </div>

                    {/* Bottom Floating Caption on Image */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-white block drop-shadow-sm text-sm">
                          {personalDetails.fullName}
                        </span>
                        <span className="text-[11px] text-sky-300 font-medium drop-shadow-sm">
                          Platform Dev I • Administrator • App Builder
                        </span>
                      </div>
                      <div className="flex items-center -space-x-1.5">
                        <SalesforceCertBadge certId="pdi" size="sm" />
                        <SalesforceCertBadge certId="admin" size="sm" />
                        <SalesforceCertBadge certId="app-builder" size="sm" />
                      </div>
                    </div>
                  </div>

                  {/* 3 Core Highlight Badges Requested in Prompt */}
                  <div className="space-y-2.5">
                    {/* Badge 1: 5 Salesforce Certifications */}
                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-sky-500/40 transition-all flex items-center gap-3 group">
                      <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center shrink-0">
                        <SalesforceCertBadge certId="pdi" size="sm" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-white">5 Salesforce Certifications</span>
                          <span className="text-[10px] font-bold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded">Verified</span>
                        </div>
                        <p className="text-[11px] text-slate-400">Platform Dev I • Admin • App Builder • Associate • AI</p>
                      </div>
                    </div>

                    {/* Badge 2: 28,000+ Trailhead Points */}
                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-amber-500/40 transition-all flex items-center gap-3 group">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
                        <TrailheadLogo className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-amber-300">28,000+ Trailhead Points</span>
                          <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">54+ Badges</span>
                        </div>
                        <p className="text-[11px] text-slate-400">Superbadges & Hands-on Apex & Flow Modules</p>
                      </div>
                    </div>

                    {/* Badge 3: Rank: Mountaineer */}
                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 transition-all flex items-center gap-3 group">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                        <Mountain className="w-5 h-5 text-emerald-400" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-emerald-300">Rank: Mountaineer</span>
                          <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">JECRC Mentor</span>
                        </div>
                        <p className="text-[11px] text-slate-400">Teaching Assistant & Active Trailblazer Contributor</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: Live Apex & LWC Code Preview */}
              {activeTab === 'code' && (
                <div className="mt-4 space-y-3 animate-in fade-in duration-300">
                  <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 relative font-mono text-xs overflow-x-auto shadow-inner">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-[11px] text-slate-400">
                      <span className="flex items-center gap-1.5 text-sky-400">
                        <Code2 className="w-3.5 h-3.5" />
                        <span>OpportunityTriggerHandler.cls</span>
                      </span>
                      <button
                        onClick={handleCopyCode}
                        className="flex items-center gap-1 text-slate-400 hover:text-white px-2 py-0.5 rounded bg-slate-900 border border-slate-800 cursor-pointer"
                      >
                        {copiedCode ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="text-slate-300 leading-relaxed text-[11px]">
                      <code>{sampleApexCode}</code>
                    </pre>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-sky-400" />
                      <span className="text-slate-300 text-[11px]">Bulkified Execution</span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span className="text-slate-300 text-[11px]">Governor Limits Safe</span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: 5x Credentials Matrix */}
              {activeTab === 'crests' && (
                <div className="mt-4 space-y-2.5 animate-in fade-in duration-300">
                  {certifications.map((cert) => (
                    <div 
                      key={cert.id}
                      className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-sky-500/40 flex items-center justify-between gap-3 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <SalesforceCertBadge certId={cert.id} size="sm" className="shrink-0" />
                        <div>
                          <p className="text-xs font-bold text-white leading-tight">{cert.name}</p>
                          <p className="text-[10px] text-slate-400 font-mono">ID: {cert.credentialId}</p>
                        </div>
                      </div>
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] font-bold text-sky-400 hover:text-sky-300 bg-sky-500/10 px-2 py-1 rounded border border-sky-500/20 shrink-0"
                      >
                        Verify
                      </a>
                    </div>
                  ))}
                </div>
              )}

              {/* Bottom Card Footer */}
              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5 text-[11px]">
                  <SalesforceCloudLogo className="w-3.5 h-3" />
                  <span>Salesforce Verified Profile</span>
                </span>
                <button 
                  onClick={() => onNavigate('certifications')}
                  className="text-sky-400 hover:text-sky-300 font-semibold flex items-center gap-0.5 transition-colors cursor-pointer text-xs"
                >
                  <span>All Credentials</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 lg:mt-16 flex justify-center">
          <button
            onClick={() => onNavigate('about')}
            className="flex flex-col items-center gap-1 text-slate-500 hover:text-sky-400 transition-colors cursor-pointer text-xs font-medium"
            aria-label="Scroll to about section"
          >
            <span>Explore Developer Journey</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </button>
        </div>

      </div>
    </section>
  );
};

