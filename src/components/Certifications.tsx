import React from 'react';
import { 
  Award, 
  Mountain, 
  Flame, 
  CheckCircle2, 
  ExternalLink, 
  Shield, 
  Sparkles, 
  BookOpen, 
  Trophy,
  Zap,
  Code
} from 'lucide-react';
import { certifications, personalDetails } from '../data/portfolioData';
import { SalesforceCloudLogo, SalesforceCertBadge, TrailheadLogo } from './SalesforceLogos';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-20 relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20 mb-3">
            <SalesforceCloudLogo className="w-4 h-3.5" />
            <span>Official Credentials & Accreditations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Salesforce <span className="salesforce-gradient-text">Certifications</span> & Trailhead
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-400">
            Officially verified credentials demonstrating rigorous Salesforce developer, administrator, and app architecture competence.
          </p>
        </div>

        {/* Trailhead High-Impact Stats Banner */}
        <div className="mb-14 rounded-2xl glass-card border border-sky-500/30 p-6 sm:p-8 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left: Mountaineer Rank Visual */}
            <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left space-y-3">
              <div className="flex items-center gap-3.5">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 via-amber-600 to-yellow-600 p-0.5 shadow-lg shadow-amber-500/25 shrink-0">
                  <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                    <TrailheadLogo className="w-10 h-10" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-wider">
                    <Trophy className="w-3.5 h-3.5" />
                    <span>Official Trailhead Rank</span>
                  </div>
                  <h3 className="text-2xl font-extrabold text-white tracking-tight">
                    {personalDetails.trailheadRank}
                  </h3>
                  <p className="text-xs text-slate-400">Trailblazer Community Member</p>
                </div>
              </div>

              <a
                id="trailhead-profile-link"
                href={personalDetails.trailheadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 pt-1"
              >
                <span>View Trailblazer Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Right: Key Stats Counters */}
            <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
              
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
                <div className="flex justify-center mb-1.5 text-sky-400">
                  <SalesforceCloudLogo className="w-5 h-4" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">
                  5
                </div>
                <div className="text-xs text-slate-400 font-medium">Certifications</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
                <div className="flex justify-center mb-1.5 text-amber-400">
                  <Flame className="w-5 h-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-amber-300">
                  28K+
                </div>
                <div className="text-xs text-slate-400 font-medium">Trailhead Points</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
                <div className="flex justify-center mb-1.5 text-emerald-400">
                  <Zap className="w-5 h-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-300">
                  54+
                </div>
                <div className="text-xs text-slate-400 font-medium">Badges Earned</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
                <div className="flex justify-center mb-1.5 text-purple-400">
                  <Shield className="w-5 h-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-purple-300">
                  4
                </div>
                <div className="text-xs text-slate-400 font-medium">Superbadges</div>
              </div>

            </div>

          </div>
        </div>

        {/* 5 Certifications Cards Grid with Official Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              id={`cert-card-${cert.id}`}
              className="rounded-2xl p-6 glass-card glass-card-hover border border-slate-800 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Subtle badge watermarked glow in card background */}
              <div className="absolute -top-6 -right-6 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
                <SalesforceCertBadge certId={cert.id} size="xl" />
              </div>

              <div>
                {/* Header with Official Salesforce Certification Shield Logo */}
                <div className="flex items-start justify-between mb-4">
                  <div className="group-hover:scale-105 transition-transform">
                    <SalesforceCertBadge certId={cert.id} size="lg" />
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
                      {cert.category}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">Official Badge</span>
                  </div>
                </div>

                {/* Certification Title */}
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-sky-300 transition-colors mb-2">
                  {cert.name}
                </h3>

                {/* Meta details */}
                <div className="space-y-1 mb-4 text-xs text-slate-400">
                  <p className="flex items-center gap-1.5">
                    <span className="font-semibold text-slate-300">Issuer:</span>
                    <span className="flex items-center gap-1">
                      <SalesforceCloudLogo className="w-3.5 h-3 inline" />
                      <span>{cert.issuer}</span>
                    </span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <span className="font-semibold text-slate-300">Credential ID:</span>
                    <span className="font-mono text-sky-300">{cert.credentialId}</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <span className="font-semibold text-slate-300">Status:</span>
                    <span className="text-emerald-400 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      {cert.issueDate}
                    </span>
                  </p>
                </div>

                {/* Skills Tested */}
                <div className="space-y-1.5 mb-5">
                  <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Core Competencies Tested:
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {cert.skillsCovered.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2 py-0.5 rounded text-[11px] bg-slate-900 text-slate-300 border border-slate-800"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <SalesforceCloudLogo className="w-3.5 h-3" />
                  <span>Salesforce Verified</span>
                </span>
                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-sky-400 hover:text-sky-300 flex items-center gap-1 transition-colors"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
