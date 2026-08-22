import React, { useState, useMemo } from 'react';
import { 
  BookOpen, 
  Search, 
  Filter, 
  CheckCircle2, 
  Code2, 
  Sparkles, 
  Award, 
  Clock, 
  Calendar, 
  Layers, 
  Terminal, 
  ChevronRight, 
  ChevronDown, 
  Download, 
  Copy, 
  Check, 
  Zap, 
  Cpu, 
  GraduationCap, 
  MessageSquare, 
  ExternalLink,
  ShieldCheck,
  Workflow
} from 'lucide-react';
import { salesforceSyllabusModules, courseTracks } from '../data/portfolioData';
import { SalesforceCloudLogo, SalesforceCertBadge, TrailheadLogo } from './SalesforceLogos';
import { DetailedCourseModule } from '../types';

interface SalesforceSyllabusProps {
  onAskAstro?: (query: string) => void;
}

export const SalesforceSyllabus: React.FC<SalesforceSyllabusProps> = ({ onAskAstro }) => {
  const [selectedTrack, setSelectedTrack] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    'module-1-architecture': true,
    'module-5-apex-core': true,
    'module-9-lwc-frontend': true,
    'module-11-agentforce-ai': true
  });
  const [copiedModuleId, setCopiedModuleId] = useState<string | null>(null);
  const [activeViewMode, setActiveViewMode] = useState<'cards' | 'roadmap'>('cards');

  // Filter modules
  const filteredModules = useMemo(() => {
    return salesforceSyllabusModules.filter(mod => {
      const matchesTrack = selectedTrack === 'all' || mod.track === selectedTrack;
      const matchesLevel = selectedLevel === 'all' || mod.level === selectedLevel;
      const matchesSearch = searchQuery.trim() === '' || 
        mod.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mod.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mod.keyTopics.some(topic => topic.toLowerCase().includes(searchQuery.toLowerCase())) ||
        mod.handsOnLab.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mod.certAlignment.some(cert => cert.toLowerCase().includes(searchQuery.toLowerCase())) ||
        mod.keyTools.some(tool => tool.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesTrack && matchesLevel && matchesSearch;
    });
  }, [selectedTrack, selectedLevel, searchQuery]);

  const toggleModule = (id: string) => {
    setExpandedModules(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const expandAll = () => {
    const all: Record<string, boolean> = {};
    salesforceSyllabusModules.forEach(m => { all[m.id] = true; });
    setExpandedModules(all);
  };

  const collapseAll = () => {
    setExpandedModules({});
  };

  const handleCopyOverview = (module: DetailedCourseModule) => {
    const text = `Salesforce Syllabus Module ${module.moduleNumber}: ${module.title} (${module.durationWeeks}, ${module.hours} hrs)\n\nKey Topics:\n${module.keyTopics.map(t => `• ${t}`).join('\n')}\n\nHands-on Lab:\n${module.handsOnLab}\n\nAligned Certifications: ${module.certAlignment.join(', ')}`;
    navigator.clipboard.writeText(text);
    setCopiedModuleId(module.id);
    setTimeout(() => setCopiedModuleId(null), 2000);
  };

  const totalHours = useMemo(() => {
    return salesforceSyllabusModules.reduce((acc, curr) => acc + curr.hours, 0);
  }, []);

  const totalTopics = useMemo(() => {
    return salesforceSyllabusModules.reduce((acc, curr) => acc + curr.keyTopics.length, 0);
  }, []);

  return (
    <section id="syllabus" className="py-20 relative border-t border-slate-800/80 scroll-mt-20">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-sky-600/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Salesforce Edition Banner */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-sky-500/15 text-sky-300 border border-sky-400/30 mb-3 shadow-lg shadow-sky-500/10">
            <SalesforceCloudLogo className="w-4 h-3.5" />
            <span>2025 – 2026 Academic & Professional Edition</span>
            <span className="px-1.5 py-0.2 rounded bg-sky-400 text-slate-950 text-[10px] font-black uppercase">
              Latest
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Comprehensive <span className="salesforce-gradient-text">Salesforce Course</span> & Detailed Syllabus
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            A battle-tested 24-week curriculum designed by <strong className="text-white">Sapna Chauhan</strong> for JECRC University engineering students and aspiring enterprise Trailblazers — spanning architecture, Apex triggers, modern LWC, Agentforce AI, and CI/CD DevOps.
          </p>
        </div>

        {/* Global Statistics Summary Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mb-10">
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-3.5 shadow-md">
            <div className="w-12 h-12 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-white">24 Weeks</div>
              <div className="text-xs text-slate-400 font-medium">Complete Program</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-3.5 shadow-md">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-emerald-400">{totalHours}+ Hrs</div>
              <div className="text-xs text-slate-400 font-medium">Hands-on Labs</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-3.5 shadow-md">
            <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-amber-400">12 Modules</div>
              <div className="text-xs text-slate-400 font-medium">{totalTopics}+ Core Topics</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-3.5 shadow-md">
            <div className="w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-purple-400">5 Certs</div>
              <div className="text-xs text-slate-400 font-medium">Exam Aligned</div>
            </div>
          </div>
        </div>

        {/* Interactive Track Selector Pills */}
        <div className="mb-6 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-sky-400" />
              <span>Select Learning Track:</span>
            </div>
            
            {/* View Mode & Expand Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={expandAll}
                className="text-xs text-slate-400 hover:text-sky-300 font-medium px-2 py-1 rounded bg-slate-900 border border-slate-800 cursor-pointer"
              >
                Expand All
              </button>
              <button
                onClick={collapseAll}
                className="text-xs text-slate-400 hover:text-slate-200 font-medium px-2 py-1 rounded bg-slate-900 border border-slate-800 cursor-pointer"
              >
                Collapse All
              </button>
              <div className="h-4 w-px bg-slate-800 mx-1" />
              <button
                onClick={() => setActiveViewMode(activeViewMode === 'cards' ? 'roadmap' : 'cards')}
                className="text-xs font-semibold text-sky-400 hover:text-white px-2.5 py-1 rounded-lg bg-sky-500/10 border border-sky-500/30 cursor-pointer flex items-center gap-1"
              >
                <Layers className="w-3 h-3" />
                <span>{activeViewMode === 'cards' ? 'Roadmap Timeline' : 'Module Cards'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {courseTracks.map((track) => {
              const isSelected = selectedTrack === track.id;
              return (
                <button
                  key={track.id}
                  onClick={() => setSelectedTrack(track.id)}
                  className={`p-3 rounded-xl text-left transition-all border cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-slate-800 border-sky-400 text-white shadow-lg shadow-sky-500/20 ring-1 ring-sky-400'
                      : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className={`text-xs font-bold truncate ${isSelected ? 'text-sky-300' : 'text-slate-300'}`}>
                      {track.name}
                    </span>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400 shrink-0">
                      {track.badgeCount}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-2 leading-snug">
                    {track.tagline}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Search & Difficulty Filter Bar */}
        <div className="mb-8 p-3 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search topics (e.g. Apex triggers, LWC wire service, Agentforce, SOQL, Governor limits, OWD)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 transition-colors"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-xs text-slate-400 shrink-0">Level:</span>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-semibold text-slate-200 focus:outline-none focus:border-sky-500 cursor-pointer"
            >
              <option value="all">All Levels (4 Levels)</option>
              <option value="Fundamentals">Fundamentals</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Enterprise Mastery">Enterprise Mastery</option>
            </select>
          </div>
        </div>

        {/* VIEW MODE 1: Interactive Module Cards */}
        {activeViewMode === 'cards' && (
          <div className="space-y-5">
            {filteredModules.length === 0 ? (
              <div className="text-center py-16 bg-slate-900/50 rounded-2xl border border-slate-800">
                <Search className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-white">No modules match your filter</h3>
                <p className="text-sm text-slate-400 mt-1">Try clearing the search query or selecting "Full Comprehensive Syllabus".</p>
                <button
                  onClick={() => { setSearchQuery(''); setSelectedTrack('all'); setSelectedLevel('all'); }}
                  className="mt-4 px-4 py-2 rounded-xl bg-sky-500 text-white font-semibold text-xs cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              filteredModules.map((module) => {
                const isExpanded = !!expandedModules[module.id];
                return (
                  <div
                    key={module.id}
                    className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                      isExpanded 
                        ? 'bg-slate-900/95 border-sky-500/40 shadow-xl shadow-sky-950/40' 
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {/* Module Clickable Header */}
                    <div
                      onClick={() => toggleModule(module.id)}
                      className="p-5 sm:p-6 cursor-pointer flex items-start sm:items-center justify-between gap-4 select-none hover:bg-slate-800/40 transition-colors"
                    >
                      <div className="flex items-start sm:items-center gap-3.5">
                        {/* Module Number Circle Badge */}
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-600 text-white font-black text-base flex items-center justify-center shrink-0 shadow-md shadow-sky-500/20">
                          {module.moduleNumber}
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                              {module.durationWeeks}
                            </span>
                            <span className="text-[11px] font-semibold text-slate-300 bg-slate-800 px-2 py-0.5 rounded">
                              {module.hours} Hours Lab
                            </span>
                            <span className="text-[11px] font-semibold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                              {module.level}
                            </span>
                            <span className="text-[11px] font-semibold text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                              Track: {module.track}
                            </span>
                          </div>

                          <h3 className="text-base sm:text-lg md:text-xl font-bold text-white leading-snug">
                            {module.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                            {module.tagline}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <div className="hidden md:flex items-center -space-x-1">
                          {module.certAlignment.slice(0, 2).map((cert, idx) => (
                            <span 
                              key={idx} 
                              className="text-[10px] font-bold text-sky-300 bg-slate-950 px-2 py-1 rounded border border-slate-800"
                              title={cert}
                            >
                              {cert.split(' ')[0]}
                            </span>
                          ))}
                        </div>
                        <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300">
                          {isExpanded ? <ChevronDown className="w-5 h-5 text-sky-400" /> : <ChevronRight className="w-5 h-5" />}
                        </div>
                      </div>
                    </div>

                    {/* Expanded Detail View */}
                    {isExpanded && (
                      <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-slate-800/80 space-y-6">
                        
                        {/* Grid: Topics & Hands-on Lab */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
                          
                          {/* Left: Key Topics (7 Cols) */}
                          <div className="lg:col-span-7 space-y-3">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                              <BookOpen className="w-4 h-4 text-sky-400" />
                              <span>Key Curriculum Topics & Lecture Breakdown</span>
                            </h4>

                            <ul className="space-y-2">
                              {module.keyTopics.map((topic, tIdx) => (
                                <li 
                                  key={tIdx} 
                                  className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
                                >
                                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                                  <span>{topic}</span>
                                </li>
                              ))}
                            </ul>

                            {/* Prerequisites & Tools */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                              <div className="p-3 rounded-xl bg-slate-950/50 border border-slate-800 text-xs">
                                <span className="font-bold text-slate-400 block mb-1">Prerequisites:</span>
                                <span className="text-slate-300">{module.prerequisites.join(' • ')}</span>
                              </div>

                              <div className="p-3 rounded-xl bg-slate-950/50 border border-slate-800 text-xs">
                                <span className="font-bold text-slate-400 block mb-1">Key Tools & Environment:</span>
                                <span className="text-sky-300 font-mono text-[11px]">{module.keyTools.join(', ')}</span>
                              </div>
                            </div>
                          </div>

                          {/* Right: Hands-on Lab & Capstone (5 Cols) */}
                          <div className="lg:col-span-5 space-y-4">
                            
                            {/* Hands-on Lab Box */}
                            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 space-y-2">
                              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                                <Zap className="w-4 h-4" />
                                <span>Mandatory Hands-On Practical Lab</span>
                              </div>
                              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                                {module.handsOnLab}
                              </p>
                            </div>

                            {/* Capstone Project Box */}
                            {module.capstoneProject && (
                              <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/25 space-y-1.5">
                                <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
                                  <GraduationCap className="w-4 h-4" />
                                  <span>Module Capstone Deliverable</span>
                                </div>
                                <p className="text-xs sm:text-sm text-white font-bold">
                                  {module.capstoneProject}
                                </p>
                              </div>
                            )}

                            {/* Aligned Certifications */}
                            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                                Official Salesforce Certifications Covered:
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {module.certAlignment.map((cert, cIdx) => (
                                  <span
                                    key={cIdx}
                                    className="px-2.5 py-1 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-300 text-xs font-semibold flex items-center gap-1.5"
                                  >
                                    <SalesforceCloudLogo className="w-3 h-2.5 text-sky-400" />
                                    <span>{cert}</span>
                                  </span>
                                ))}
                              </div>
                            </div>

                          </div>
                        </div>

                        {/* Optional Code Snippet Tab */}
                        {module.sampleCodeSnippet && (
                          <div className="rounded-xl bg-slate-950 border border-slate-800 p-3.5 space-y-2">
                            <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2">
                              <span className="font-mono text-sky-400 flex items-center gap-1.5 font-bold">
                                <Code2 className="w-4 h-4" />
                                <span>{module.sampleCodeSnippet.caption}</span>
                              </span>
                              <span className="uppercase text-[10px] bg-slate-900 px-2 py-0.5 rounded font-mono text-slate-400">
                                {module.sampleCodeSnippet.language}
                              </span>
                            </div>
                            <pre className="text-slate-300 font-mono text-xs overflow-x-auto leading-relaxed p-1">
                              <code>{module.sampleCodeSnippet.code}</code>
                            </pre>
                          </div>
                        )}

                        {/* Action Footer for this Module */}
                        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleCopyOverview(module)}
                              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                            >
                              {copiedModuleId === module.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                                  <span className="text-emerald-400">Copied!</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Copy Module Outline</span>
                                </>
                              )}
                            </button>
                          </div>

                          {/* Trigger Astro Chatbot */}
                          {onAskAstro && (
                            <button
                              onClick={() => onAskAstro(`Tell me more about Syllabus Module ${module.moduleNumber}: ${module.title} and how to practice the hands-on lab.`)}
                              className="px-4 py-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-300 hover:text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
                            >
                              <MessageSquare className="w-3.5 h-3.5 text-sky-400" />
                              <span>Ask Astro AI about Module {module.moduleNumber}</span>
                            </button>
                          )}
                        </div>

                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* VIEW MODE 2: Visual Roadmap Timeline */}
        {activeViewMode === 'roadmap' && (
          <div className="relative pl-6 sm:pl-8 border-l-2 border-sky-500/30 space-y-8 my-8 ml-2 sm:ml-4">
            {salesforceSyllabusModules.map((mod, idx) => (
              <div key={mod.id} className="relative group">
                {/* Timeline Dot */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-slate-950 border-2 border-sky-400 flex items-center justify-center group-hover:scale-125 transition-transform">
                  <div className="w-2 h-2 rounded-full bg-sky-400" />
                </div>

                <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-sky-500/40 transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-black text-sky-400 bg-sky-500/10 px-2.5 py-0.5 rounded border border-sky-500/20">
                      Module {mod.moduleNumber} • {mod.durationWeeks}
                    </span>
                    <span className="text-xs text-amber-400 font-semibold">
                      {mod.track} Track ({mod.hours} Hours)
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white">{mod.title}</h3>
                  <p className="text-xs text-slate-300 mt-1">{mod.tagline}</p>

                  <div className="mt-3 p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300">
                    <strong className="text-amber-400">Lab Assignment: </strong>
                    {mod.handsOnLab}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80 text-[11px]">
                    <span className="text-slate-400">
                      Certs: <strong className="text-sky-300">{mod.certAlignment.join(', ')}</strong>
                    </span>
                    {onAskAstro && (
                      <button
                        onClick={() => onAskAstro(`Explain ${mod.title} concepts in Salesforce with examples`)}
                        className="text-sky-400 hover:text-sky-300 font-bold cursor-pointer flex items-center gap-1"
                      >
                        <span>Study with Astro AI</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom Banner: Download & Academic Mentorship Callout */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-sky-950/80 via-slate-900 to-indigo-950/70 border border-sky-500/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 p-0.5 shadow-lg shadow-sky-500/30 shrink-0">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                <SalesforceCloudLogo className="w-9 h-7 text-sky-400" />
              </div>
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Looking for Salesforce Academic Coaching or Lab Guidance?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
                Sapna mentors university students and aspiring professionals at JECRC University. Connect directly for customized laboratory walkthroughs and exam prep roadmaps.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {onAskAstro && (
              <button
                onClick={() => onAskAstro('How can I prepare for the complete Salesforce Developer 24-week curriculum?')}
                className="px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-sky-500/25 transition-all cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Ask Astro AI Mentor</span>
              </button>
            )}
            <a
              href="#contact"
              className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs sm:text-sm transition-colors"
            >
              Contact Sapna
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
