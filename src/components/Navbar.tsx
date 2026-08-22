import React, { useState, useEffect } from 'react';
import { 
  Award, 
  Menu, 
  X, 
  FileText, 
  Send, 
  Linkedin, 
  Sparkles,
  ChevronRight,
  GraduationCap,
  Flame,
  ExternalLink
} from 'lucide-react';
import { personalDetails } from '../data/portfolioData';
import { SalesforceCloudLogo, SalesforceBrandBadge, TrailheadLogo } from './SalesforceLogos';

interface NavbarProps {
  onOpenResume: () => void;
  onOpenChatbot?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, onOpenChatbot }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['hero', 'about', 'expertise', 'syllabus', 'experience', 'certifications', 'projects', 'teaching', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'expertise', label: 'Expertise' },
    { id: 'syllabus', label: 'Course & Syllabus' },
    { id: 'experience', label: 'Experience' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'projects', label: 'Projects' },
    { id: 'teaching', label: 'Mentorship' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const navOffset = 85;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header 
      id="main-navbar"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    >
      {/* Top Salesforce Ecosystem Ribbon */}
      <div className="bg-gradient-to-r from-slate-950 via-sky-950/80 to-slate-950 border-b border-sky-500/20 py-1.5 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-300">
            <SalesforceCloudLogo className="w-4 h-3 text-sky-400 shrink-0" />
            <span className="font-bold text-white tracking-wide uppercase text-[11px]">Salesforce Ecosystem:</span>
            <span className="hidden sm:inline text-sky-300 font-medium">5x Certified Platform Developer & Administrator</span>
            <span className="hidden md:inline text-slate-600">•</span>
            <span className="hidden md:inline-flex items-center gap-1 text-amber-300 font-medium">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>28,000+ Trailhead Points</span>
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px] text-slate-300">
            <span className="hidden lg:inline text-emerald-400 flex items-center gap-1 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Teaching Assistant @ JECRC University
            </span>
            <a 
              href={personalDetails.trailheadUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-semibold transition-colors"
            >
              <TrailheadLogo className="w-3.5 h-3.5" />
              <span>Trailhead</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar Bar */}
      <div className={`transition-all duration-300 ${
        isScrolled 
          ? 'bg-slate-950/90 backdrop-blur-xl border-b border-sky-500/20 shadow-xl shadow-black/50 py-2.5' 
          : 'bg-slate-950/60 backdrop-blur-md py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand / Logo */}
            <button 
              id="nav-brand-btn"
              onClick={() => scrollTo('hero')}
              className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
            >
              <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-700 text-white font-black shadow-lg shadow-sky-500/25 group-hover:scale-105 transition-transform">
                <span className="text-base">SC</span>
                <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-slate-950 border border-sky-400 shadow-sm">
                  <SalesforceCloudLogo className="w-3.5 h-3" />
                </span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-slate-100 text-base sm:text-lg tracking-tight group-hover:text-sky-300 transition-colors">
                    {personalDetails.fullName}
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-500/15 text-sky-300 border border-sky-400/30">
                    <SalesforceCloudLogo className="w-3.5 h-2.5" />
                    <span>Salesforce Dev</span>
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-medium hidden sm:block">
                  Developer & Academic Mentor • JECRC University
                </p>
              </div>
            </button>

            {/* Desktop Nav Items */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2 bg-slate-900/60 p-1 rounded-xl border border-slate-800/80">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => scrollTo(link.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs xl:text-sm font-semibold transition-all cursor-pointer ${
                    activeSection === link.id
                      ? 'text-white bg-sky-500/25 border border-sky-400/50 shadow-sm shadow-sky-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60 border border-transparent'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Right CTAs */}
            <div className="hidden md:flex items-center gap-2.5">
              {onOpenChatbot && (
                <button
                  id="nav-astro-chat-btn"
                  onClick={onOpenChatbot}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-bold bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-400/40 transition-all cursor-pointer shadow-sm hover:shadow-sky-500/20"
                >
                  <img 
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8XIzWjSUudDPSLG78AiOvV27eQBkBZpcPQL03hZTzJg&s=10"
                    alt="Astro"
                    className="w-4 h-4 rounded-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <span>Ask Astro AI</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                </button>
              )}

              <button
                id="nav-resume-btn"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 hover:border-sky-500/40 transition-all cursor-pointer shadow-sm"
              >
                <FileText className="w-4 h-4 text-sky-400" />
                <span>Resume</span>
              </button>

              <button
                id="nav-contact-btn"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-sky-500 via-sky-600 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white shadow-md shadow-sky-500/30 transition-all cursor-pointer hover:shadow-sky-500/50 hover:-translate-y-0.5"
              >
                <Send className="w-4 h-4" />
                <span>Contact</span>
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex md:hidden items-center gap-2">
              <button
                id="mobile-resume-trigger"
                onClick={onOpenResume}
                className="p-2 rounded-lg bg-slate-800/80 text-slate-300 border border-slate-700 text-xs"
                aria-label="View Resume"
              >
                <FileText className="w-4 h-4 text-sky-400" />
              </button>
              <button
                id="mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-slate-800/90 text-slate-300 hover:text-white border border-slate-700 focus:outline-none cursor-pointer"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6 text-sky-400" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div 
          id="mobile-nav-panel"
          className="md:hidden bg-slate-950/95 border-b border-sky-500/30 px-4 pt-3 pb-6 space-y-2 shadow-2xl backdrop-blur-xl animate-in slide-in-from-top duration-200"
        >
          <div className="p-3 mb-2 rounded-xl bg-slate-900/90 border border-sky-500/20">
            <div className="flex items-center gap-2 text-xs font-bold text-sky-400 mb-1">
              <SalesforceCloudLogo className="w-4 h-3.5" />
              <span>Salesforce Certified Developer</span>
            </div>
            <p className="text-xs text-slate-400">
              Trailhead Mountaineer • 28K+ Points • TA @ JECRC University
            </p>
          </div>

          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between transition-colors ${
                activeSection === link.id
                  ? 'bg-sky-500/15 text-sky-400 font-bold border border-sky-500/30'
                  : 'text-slate-300 hover:bg-slate-800/60'
              }`}
            >
              <span>{link.label}</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </button>
          ))}

          <div className="pt-3 border-t border-slate-800/80 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold bg-slate-800 text-slate-200 border border-slate-700"
            >
              <FileText className="w-4 h-4 text-sky-400" />
              <span>View Full Resume</span>
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/30"
            >
              <Send className="w-4 h-4" />
              <span>Contact Sapna</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

