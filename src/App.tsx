import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Expertise } from './components/Expertise';
import { SalesforceSyllabus } from './components/SalesforceSyllabus';
import { Experience } from './components/Experience';
import { Certifications } from './components/Certifications';
import { Projects } from './components/Projects';
import { TeachingImpact } from './components/TeachingImpact';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { SalesforceChatbot } from './components/SalesforceChatbot';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatExternalQuery, setChatExternalQuery] = useState<string | null>(null);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const navOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleAskAstro = (query: string) => {
    setChatExternalQuery(query);
    setIsChatOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-sky-500 selection:text-white flex flex-col font-sans">
      {/* Sticky Top Navigation */}
      <Navbar 
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenChatbot={() => setIsChatOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <Hero 
          onOpenResume={() => setIsResumeOpen(true)} 
          onNavigate={handleNavigate} 
        />
        
        <About 
          onOpenResume={() => setIsResumeOpen(true)} 
          onNavigate={handleNavigate} 
        />
        
        <Expertise />

        {/* 2025/2026 Latest Salesforce Course & Syllabus */}
        <SalesforceSyllabus onAskAstro={handleAskAstro} />
        
        <Experience />
        
        <Certifications />
        
        <Projects />
        
        <TeachingImpact />
        
        <Contact onOpenResume={() => setIsResumeOpen(true)} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Structured Resume Modal */}
      <ResumeModal 
        isOpen={isResumeOpen} 
        onClose={() => setIsResumeOpen(false)} 
      />

      {/* Salesforce Trailhead Astro AI Chatbot */}
      <SalesforceChatbot
        isOpen={isChatOpen}
        onToggle={() => setIsChatOpen(prev => !prev)}
        externalQuery={chatExternalQuery}
        onClearExternalQuery={() => setChatExternalQuery(null)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
