import React from 'react';
import { 
  Award, 
  ArrowUp, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  Heart, 
  Mountain,
  GraduationCap
} from 'lucide-react';
import { personalDetails } from '../data/portfolioData';
import { SalesforceCloudLogo, TrailheadLogo } from './SalesforceLogos';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-700 text-white font-bold flex items-center justify-center shadow-md">
                <span>SC</span>
                <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-slate-950 border border-sky-500/50">
                  <SalesforceCloudLogo className="w-3 h-2.5" />
                </span>
              </div>
              <div>
                <h3 className="font-bold text-white text-base">{personalDetails.fullName}</h3>
                <p className="text-xs text-sky-400 font-medium flex items-center gap-1">
                  <SalesforceCloudLogo className="w-3 h-2.5" />
                  <span>{personalDetails.title}</span>
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Salesforce Certified Developer & Teaching Assistant at JECRC University. Building scalable Force.com solutions and mentoring the next generation of software engineers.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <TrailheadLogo className="w-4 h-4" />
              <span>Trailhead Mountaineer with 28K+ Points • 54 Badges</span>
            </div>
          </div>

          {/* Navigation Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider text-slate-300">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => scrollToSection('about')} className="hover:text-sky-400 transition-colors cursor-pointer">
                  About Sapna
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('expertise')} className="hover:text-sky-400 transition-colors cursor-pointer">
                  Areas of Expertise
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('experience')} className="hover:text-sky-400 transition-colors cursor-pointer">
                  Work & Teaching Experience
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('certifications')} className="hover:text-sky-400 transition-colors cursor-pointer">
                  Salesforce Certifications
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('projects')} className="hover:text-sky-400 transition-colors cursor-pointer">
                  Solutions & Architecture
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('teaching')} className="hover:text-sky-400 transition-colors cursor-pointer">
                  JECRC Mentorship & Labs
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider text-slate-300">
              Direct Contact
            </h4>
            <div className="space-y-2 text-xs text-slate-300">
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-sky-400" />
                <a href={`mailto:${personalDetails.primaryEmail}`} className="hover:text-sky-400 transition-colors">
                  {personalDetails.primaryEmail}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
                <a href={`mailto:${personalDetails.academicEmail}`} className="hover:text-amber-400 transition-colors">
                  {personalDetails.academicEmail}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <a href={`tel:${personalDetails.phone.replace(/\s+/g, '')}`} className="hover:text-emerald-400 transition-colors">
                  {personalDetails.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{personalDetails.location}</span>
              </p>
            </div>

            <div className="pt-2">
              <a
                href={personalDetails.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-sky-400 text-xs font-semibold border border-slate-800 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} Sapna Chauhan. All rights reserved. Salesforce Developer & Educator.
          </p>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">Jodhpur & Jaipur, Rajasthan, India</span>
            <button
              id="footer-back-to-top"
              onClick={scrollToTop}
              className="flex items-center gap-1 text-slate-400 hover:text-sky-400 transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
