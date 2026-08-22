import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  X, 
  Send, 
  Sparkles, 
  Terminal, 
  Copy, 
  Check, 
  RotateCcw, 
  Minimize2, 
  Maximize2, 
  BookOpen, 
  Award, 
  Code2, 
  HelpCircle, 
  ExternalLink,
  Flame,
  Zap,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  GraduationCap
} from 'lucide-react';
import { 
  personalDetails, 
  certifications, 
  salesforceSyllabusModules, 
  projectsData, 
  chatbotKnowledge 
} from '../data/portfolioData';
import { SalesforceCloudLogo, TrailheadLogo, SalesforceCertBadge } from './SalesforceLogos';
import { ChatMessage } from '../types';

interface SalesforceChatbotProps {
  isOpen: boolean;
  onToggle: () => void;
  externalQuery?: string | null;
  onClearExternalQuery?: () => void;
  onNavigate?: (sectionId: string) => void;
}

export const SalesforceChatbot: React.FC<SalesforceChatbotProps> = ({
  isOpen,
  onToggle,
  externalQuery,
  onClearExternalQuery,
  onNavigate
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'astro',
      text: chatbotKnowledge.astroTheme.greeting,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedPrompts: [
        "📚 What is the 2025/2026 Developer Syllabus?",
        "⚡ Explain Apex Trigger Handler Pattern",
        "🤖 What is Salesforce Agentforce?",
        "🏆 How can I pass Platform Developer I?",
        "👩‍🏫 Tell me about Sapna's JECRC mentorship",
        "🎯 Take a quick 3-question Salesforce Quiz"
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState<number | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen, messages, isTyping]);

  // Handle external query passed from syllabus or hero buttons
  useEffect(() => {
    if (externalQuery && externalQuery.trim() !== '') {
      handleSendMessage(externalQuery);
      if (onClearExternalQuery) {
        onClearExternalQuery();
      }
    }
  }, [externalQuery]);

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: `reset-${Date.now()}`,
        sender: 'astro',
        text: "Fresh Trailhead canvas ready! 🏕️ What would you like to explore next? You can ask about our 24-week Salesforce Syllabus, Apex OOP code, LWC wire services, Agentforce, or Sapna's credentials.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedPrompts: chatbotKnowledge.suggestedQuestions
      }
    ]);
    setQuizScore(null);
  };

  // Salesforce AI Chatbot Reasoning & Knowledge Resolution Engine
  const generateAstroResponse = (query: string): {
    text: string;
    codeSnippet?: { language: string; code: string };
    suggestedPrompts?: string[];
    actionLink?: { label: string; actionType: 'navigate' | 'external' | 'copy'; target: string };
  } => {
    const q = query.toLowerCase();

    // 1. QUIZ MODE
    if (q.includes('quiz') || q.includes('test my knowledge') || q.includes('practice question')) {
      return {
        text: `🎯 **Trailblazer Salesforce Rapid Quiz (Question 1 of 3)**\n\n**Q: What is the maximum number of synchronous SOQL queries permitted in a single Apex transaction under Governor Limits?**\n\n1️⃣ 50\n2️⃣ 100\n3️⃣ 150\n4️⃣ 200`,
        suggestedPrompts: [
          "Answer: 100 SOQL queries",
          "Answer: 50 SOQL queries",
          "Answer: 150 SOQL queries",
          "Show Apex governor limits breakdown"
        ]
      };
    }

    if (q.includes('100 soql') || q.includes('answer: 100')) {
      return {
        text: `🎉 **Correct! (1/3)** The synchronous Apex Governor Limit is **100 SOQL queries** (and 200 for Asynchronous/Batch Apex).\n\n**Next Question (2/3):**\nWhich Lightning Web Component wire adapter is used to fetch a single record from Salesforce without writing custom Apex?\n\n1️⃣ \`getRecord\` from \`lightning/uiRecordApi\`\n2️⃣ \`fetchData\` from \`lightning/apex\`\n3️⃣ \`getApexRecord\` from \`lightning/dataService\``,
        suggestedPrompts: [
          "Answer: getRecord from lightning/uiRecordApi",
          "Answer: fetchData from lightning/apex",
          "Explain LWC Wire Service in detail"
        ]
      };
    }

    if (q.includes('getrecord from lightning/uiRecordApi') || q.includes('answer: getrecord')) {
      return {
        text: `🌟 **Brilliant! (2/3)** \`getRecord\` from \`lightning/uiRecordApi\` automatically reads record fields and leverages the client-side Lightning Data Service cache!\n\n**Final Question (3/3):**\nWhen should you use a **Before-Save Record-Triggered Flow** instead of an **After-Save Flow**?\n\n1️⃣ When you need to send an outbound email alert\n2️⃣ When updating fields on the same triggering record without extra DML costs\n3️⃣ When creating related child records`,
        suggestedPrompts: [
          "Answer: When updating fields on the same triggering record",
          "Answer: When creating related child records",
          "Tell me about 2025 Salesforce Flow best practices"
        ]
      };
    }

    if (q.includes('same triggering record')) {
      return {
        text: `🏆 **100% Trailblazer Score! 3/3 Correct!**\n\nBefore-Save flows execute **up to 10x faster** than After-Save flows because they update the record in memory before it is committed to the database, consuming zero extra DML statements!`,
        suggestedPrompts: [
          "Show complete 2025/2026 Salesforce Syllabus",
          "Explain Apex Trigger Handler Pattern",
          "Ask another question"
        ]
      };
    }

    // 2. 2025/2026 SALESFORCE SYLLABUS & COURSE OVERVIEW
    if (q.includes('syllabus') || q.includes('course') || q.includes('curriculum') || q.includes('modules') || q.includes('weeks') || q.includes('2025') || q.includes('2026') || q.includes('roadmap')) {
      return {
        text: `📖 **Latest 2025/2026 Salesforce Course & Syllabus Roadmap (24 Weeks • 280+ Lab Hours)**\n\nThe curriculum is structured across 4 distinct learning tracks designed by Sapna Chauhan for university students and developers:\n\n` +
          `🔹 **Phase 1: Architecture, Data & Security (Weeks 1 - 6)**\n` +
          `• Module 1: Multi-tenant Cloud CRM Ecosystem & Virtualization\n` +
          `• Module 2: Enterprise Relational Data Modeling & Schema Builder\n` +
          `• Module 3: Zero-Trust Security, OWD, Role Hierarchy & FLS\n\n` +
          `🔹 **Phase 2: Automation & Apex Backend Core (Weeks 7 - 14)**\n` +
          `• Module 4: Declarative Automation Masterclass (Screen & Record-Triggered Flows)\n` +
          `• Module 5: Apex OOP Core, Collections & Governor Limits\n` +
          `• Module 6: Bulkified Apex Trigger Frameworks & Recursion Guards\n` +
          `• Module 7: High-Performance SOQL / SOSL Query Tuning\n\n` +
          `🔹 **Phase 3: Advanced Dev, LWC & APIs (Weeks 15 - 21)**\n` +
          `• Module 8: Asynchronous Apex (Queueable, Batch & Schedulable)\n` +
          `• Module 9: Modern Lightning Web Components (LWC) & Wire Service\n` +
          `• Module 10: Enterprise REST/SOAP APIs & Named Credentials\n\n` +
          `🔹 **Phase 4: Agentforce AI & DevOps (Weeks 22 - 24)**\n` +
          `• Module 11: Salesforce AI, Agentforce & Data Cloud\n` +
          `• Module 12: Apex Unit Testing (90%+ Coverage) & GitHub Actions CI/CD`,
        suggestedPrompts: [
          "Explore Module 5: Apex Core & Triggers",
          "Explore Module 9: Lightning Web Components (LWC)",
          "Explore Module 11: Agentforce & AI",
          "How to pass Salesforce Platform Developer I (PDI)?"
        ],
        actionLink: {
          label: "View Interactive Syllabus Section",
          actionType: 'navigate',
          target: 'syllabus'
        }
      };
    }

    // 3. APEX TRIGGER HANDLER & SAMPLE CODE
    if (q.includes('trigger') || q.includes('handler') || q.includes('bulkification') || q.includes('recursion') || q.includes('trigger framework')) {
      return {
        text: `⚡ **Enterprise Apex Trigger Handler Architectural Pattern**\n\nIn modern Salesforce development, triggers should **never contain business logic**. Instead, use a single trigger per object that delegates to a handler class with bulkified sets and recursion protection:`,
        codeSnippet: {
          language: "apex",
          code: `// 1. Clean Apex Trigger (One trigger per object)
trigger OpportunityTrigger on Opportunity (before insert, before update, after update) {
    if (Trigger.isBefore && Trigger.isUpdate) {
        OpportunityTriggerHandler.handleBeforeUpdate(Trigger.new, Trigger.oldMap);
    }
}

// 2. Centralized Handler Class
public with sharing class OpportunityTriggerHandler {
    private static Set<Id> processedOppIds = new Set<Id>(); // Recursion Guard

    public static void handleBeforeUpdate(List<Opportunity> newOpps, Map<Id, Opportunity> oldOppMap) {
        List<Opportunity> highValueOpps = new List<Opportunity>();
        
        for (Opportunity opp : newOpps) {
            // Check if stage changed and avoid infinite trigger recursion
            Opportunity oldOpp = oldOppMap.get(opp.Id);
            if (!processedOppIds.contains(opp.Id) && opp.Amount > 100000 && opp.StageName != oldOpp.StageName) {
                highValueOpps.add(opp);
                processedOppIds.add(opp.Id);
            }
        }
        
        if (!highValueOpps.isEmpty()) {
            SecurityAuditService.logComplianceAudit(highValueOpps);
        }
    }
}`
        },
        suggestedPrompts: [
          "What are the 5 essential Trigger Context variables?",
          "How to write Unit Tests with 90%+ code coverage?",
          "Explain Asynchronous Queueable Apex vs Batch Apex"
        ]
      };
    }

    // 4. AGENTFORCE & SALESFORCE AI
    if (q.includes('agentforce') || q.includes('ai') || q.includes('einstein') || q.includes('copilot') || q.includes('prompt builder') || q.includes('data cloud') || q.includes('trust layer')) {
      return {
        text: `🤖 **Salesforce Agentforce & Einstein 1 Platform (2025/2026 Curriculum Module 11)**\n\n**Agentforce** enables organizations to deploy autonomous, trusted AI agents across Sales, Service, and Commerce operations:\n\n` +
          `1️⃣ **Autonomous Agents vs Static Bots**: Unlike rule-based bots, Agentforce agents reason dynamically using LLMs grounded in enterprise CRM data.\n` +
          `2️⃣ **Topics & Instructions**: You configure domain areas (e.g. *Order Tracking*, *Tier Upgrades*) with strict instructions and guardrails.\n` +
          `3️⃣ **Actions**: Agents execute real work by calling Invocable Apex methods, Flow automations, or REST APIs.\n` +
          `4️⃣ **Einstein Trust Layer**: Ensures zero data retention by third-party LLMs, automatic PII masking, toxic language filtering, and complete audit logging.\n` +
          `5️⃣ **Data Cloud Vector Grounding**: Connects structured CRM records and unstructured PDF contracts for semantic search!`,
        suggestedPrompts: [
          "How to write an Invocable Apex method for Agentforce?",
          "Explain Salesforce Data Cloud concepts",
          "View Module 11 in Course Syllabus"
        ]
      };
    }

    // 5. LIGHTNING WEB COMPONENTS (LWC)
    if (q.includes('lwc') || q.includes('lightning web component') || q.includes('wire') || q.includes('lightning message service') || q.includes('imperative')) {
      return {
        text: `⚡ **Modern Lightning Web Components (LWC) Architecture (Module 9)**\n\nLWC is built on W3C Web Standards (Shadow DOM, Custom Elements, ECMAScript 6+). Here is how you use the **\`@wire\` service** for automatic caching and reactivity:`,
        codeSnippet: {
          language: "javascript",
          code: `import { LightningElement, api, wire } from 'lwc';
import getAccountDetails from '@salesforce/apex/AccountController.getAccountDetails';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class AccountCard extends LightningElement {
    @api recordId; // Received from Lightning Record Page
    account;

    // Reactive wire adapter automatically fetches when recordId is ready
    @wire(getAccountDetails, { accountId: '$recordId' })
    wiredAccount({ error, data }) {
        if (data) {
            this.account = data;
        } else if (error) {
            this.dispatchEvent(new ShowToastEvent({
                title: 'Data Load Error',
                message: error.body.message,
                variant: 'error'
            }));
        }
    }
}`
        },
        suggestedPrompts: [
          "Difference between Wire Service and Imperative Apex",
          "How to pass data between sibling LWC components with LMS?",
          "View LWC Module 9 in Syllabus"
        ]
      };
    }

    // 6. CERTIFICATIONS & EXAM GUIDES
    if (q.includes('cert') || q.includes('pdi') || q.includes('platform developer') || q.includes('adm-201') || q.includes('administrator') || q.includes('app builder') || q.includes('pass') || q.includes('exam')) {
      return {
        text: `🏆 **Salesforce Certification Master Guide (Aligned with Sapna's 5x Credentials)**\n\n` +
          `🥇 **Platform Developer I (PDI)**:\n` +
          `• Focus: Apex OOP, Bulkified Triggers, SOQL/SOSL joins, Governor limits, LWC wire service, and Unit Testing (\`@isTest\`, \`Test.startTest\`).\n` +
          `• Tip: Always look for bulkification and SOQL-in-loops traps in scenario questions!\n\n` +
          `🥈 **Salesforce Administrator (ADM-201)**:\n` +
          `• Focus: Security (OWD, Sharing Rules, Permission Sets), Flow Builder (Screen & Record-Triggered), Custom Objects, and Analytics.\n\n` +
          `🥉 **Platform App Builder**:\n` +
          `• Focus: Relational data modeling (Master-Detail vs Lookup), Roll-up calculations, and Lightning App Builder page optimization.`,
        suggestedPrompts: [
          "Verify Sapna Chauhan's 5 Salesforce Certifications",
          "What are the best Trailhead Superbadges for PDI?",
          "Show course syllabus certification alignment"
        ],
        actionLink: {
          label: "View Certifications Showcase",
          actionType: 'navigate',
          target: 'certifications'
        }
      };
    }

    // 7. SAPNA CHAUHAN'S BACKGROUND, JECRC & PROJECTS
    if (q.includes('sapna') || q.includes('author') || q.includes('mentor') || q.includes('jecrc') || q.includes('experience') || q.includes('university') || q.includes('student') || q.includes('contact') || q.includes('email') || q.includes('resume')) {
      return {
        text: `👩‍🏫 **About Sapna Chauhan**\n\n` +
          `• **Role**: Salesforce Certified Developer & Teaching Assistant at **JECRC University** (Jaipur, India).\n` +
          `• **Credentials**: **5x Salesforce Certified** (Platform Developer I, Administrator ADM-201, Platform App Builder, Associate, AI Specialist).\n` +
          `• **Trailhead Score**: **28,450+ Trailhead Points**, Rank: **Mountaineer**, with 54+ Badges & Superbadges.\n` +
          `• **Teaching Impact**: Coached **120+ B.Tech engineering students** with 180+ laboratory hours and a 92% student certification pass rate!\n` +
          `• **Direct Email**: \`chauhan.sapna04@gmail.com\` | Academic: \`sapna.chauhan@jecrcu.edu.in\``,
        suggestedPrompts: [
          "View Sapna's Projects & Apex implementations",
          "View Teaching Impact & Laboratory Curriculum",
          "Get in touch with Sapna for Salesforce roles"
        ],
        actionLink: {
          label: "Jump to About Sapna Section",
          actionType: 'navigate',
          target: 'about'
        }
      };
    }

    // 8. ASYNC APEX (BATCH, QUEUEABLE, FUTURE)
    if (q.includes('async') || q.includes('batch') || q.includes('queueable') || q.includes('future') || q.includes('schedulable')) {
      return {
        text: `⚙️ **Asynchronous Apex Comparison Matrix (Module 8)**\n\n` +
          `• **Queueable Apex** (\`implements Queueable\`): Best for complex jobs requiring custom objects, chaining jobs, and receiving Job IDs.\n` +
          `• **Batch Apex** (\`implements Database.Batchable<sObject>\`): Processes high volumes (up to 50 million records) in chunks of 200 with \`start()\`, \`execute()\`, and \`finish()\`.\n` +
          `• **Future Methods** (\`@future(callout=true)\`): Lightweight asynchronous calls, commonly used for external callouts from triggers.\n` +
          `• **Schedulable Apex** (\`implements Schedulable\`): Runs on a scheduled Cron expression (e.g. nocturnal batch data maintenance).`,
        suggestedPrompts: [
          "Write sample Batch Apex code",
          "Write sample Queueable Apex code",
          "What are asynchronous governor limits?"
        ]
      };
    }

    // DEFAULT SMART FALLBACK
    return {
      text: `🚀 **I'm on it, Trailblazer!** Regarding **"${query}"**:\n\n` +
        `Our latest 2025/2026 curriculum comprehensively covers this across our 24-week program. Here are recommended next topics you can explore with me:`,
      suggestedPrompts: [
        "📚 Show full 24-week Syllabus Breakdown",
        "⚡ Show Apex Trigger Handler Example",
        "🤖 Explain Salesforce Agentforce & AI",
        "🎯 Start a Salesforce Practice Quiz",
        "👩‍🏫 About Sapna Chauhan & JECRC Teaching"
      ]
    };
  };

  const handleSendMessage = (textToSend?: string) => {
    const query = (textToSend || inputValue).trim();
    if (!query) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking and responsive Trailblazer response
    setTimeout(() => {
      const responseData = generateAstroResponse(query);
      const astroMsg: ChatMessage = {
        id: `astro-${Date.now()}`,
        sender: 'astro',
        text: responseData.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        codeSnippet: responseData.codeSnippet,
        suggestedPrompts: responseData.suggestedPrompts,
        actionLink: responseData.actionLink
      };

      setMessages(prev => [...prev, astroMsg]);
      setIsTyping(false);
    }, 600);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleActionLinkClick = (actionLink: { label: string; actionType: 'navigate' | 'external' | 'copy'; target: string }) => {
    if (actionLink.actionType === 'navigate' && onNavigate) {
      onNavigate(actionLink.target);
    }
  };

  return (
    <>
      {/* Floating Trigger Button (Bottom-Right) with Astro Mascot Theme */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
          {/* Friendly prompt bubble */}
          <div className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-900/95 border border-sky-500/40 text-slate-200 text-xs font-semibold shadow-2xl shadow-sky-950/80 animate-bounce">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Chat with <strong className="text-sky-300">Astro AI</strong> & explore Syllabus</span>
          </div>

          <button
            id="astro-chatbot-trigger"
            onClick={onToggle}
            className="group relative w-16 h-16 rounded-full bg-gradient-to-tr from-sky-600 via-blue-600 to-indigo-600 p-0.5 shadow-2xl shadow-sky-500/40 hover:shadow-sky-500/60 hover:scale-105 transition-all cursor-pointer flex items-center justify-center ring-2 ring-sky-400/40"
            aria-label="Open Astro Salesforce AI Chatbot"
          >
            {/* Mascot Avatar Container */}
            <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center overflow-hidden relative">
              <img 
                src={chatbotKnowledge.astroTheme.avatarUrl}
                alt="Astro Salesforce AI Mascot"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                referrerPolicy="no-referrer"
              />
              
              {/* Online Green Pulsing Indicator */}
              <div className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-slate-950 flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
              </div>
            </div>
          </button>
        </div>
      )}

      {/* Floating / Docked Chat Window Container */}
      {isOpen && (
        <div 
          id="astro-chatbot-window"
          className={`fixed z-50 transition-all duration-300 flex flex-col rounded-3xl overflow-hidden border border-sky-500/40 bg-slate-950 shadow-2xl shadow-sky-950/90 ${
            isMaximized 
              ? 'inset-4 sm:inset-10 max-w-4xl mx-auto max-h-[90vh]' 
              : 'bottom-4 right-4 sm:bottom-6 sm:right-6 w-[94vw] sm:w-[440px] h-[620px] max-h-[85vh]'
          }`}
        >
          {/* Header Bar with Astro Mascot & Salesforce Trailhead Theme */}
          <div className="px-4 py-3.5 bg-gradient-to-r from-sky-950 via-slate-900 to-blue-950 border-b border-sky-500/30 flex items-center justify-between shrink-0">
            
            <div className="flex items-center gap-3">
              {/* Astro Avatar */}
              <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 p-0.5 shadow-md shadow-sky-500/25 shrink-0">
                <div className="w-full h-full rounded-[14px] bg-slate-950 overflow-hidden">
                  <img 
                    src={chatbotKnowledge.astroTheme.avatarUrl}
                    alt="Astro Salesforce Assistant"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-slate-950" />
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-bold text-white flex items-center gap-1">
                    <span>Astro AI Mentor</span>
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  </h3>
                  <span className="text-[10px] font-extrabold px-1.5 py-0.2 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30">
                    2025/2026 Syllabus
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                  <span>Salesforce Trailhead AI Study Companion</span>
                </p>
              </div>
            </div>

            {/* Window Controls */}
            <div className="flex items-center gap-1 text-slate-400">
              <button
                onClick={handleResetChat}
                className="p-1.5 rounded-lg hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
                title="Reset conversation"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              
              <button
                onClick={() => setIsMaximized(!isMaximized)}
                className="hidden sm:block p-1.5 rounded-lg hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
                title={isMaximized ? "Restore window size" : "Maximize window"}
              >
                {isMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>

              <button
                onClick={onToggle}
                className="p-1.5 rounded-lg hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
                title="Close chat"
              >
                <X className="w-5 h-5 text-slate-300" />
              </button>
            </div>

          </div>

          {/* Quick Syllabus & Topics Ticker Bar */}
          <div className="px-3 py-1.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between text-[11px] text-slate-400 overflow-x-auto shrink-0">
            <span className="flex items-center gap-1 font-semibold text-sky-300 shrink-0">
              <SalesforceCloudLogo className="w-3.5 h-3" />
              <span>Trailhead AI Hub</span>
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-amber-400">★ 28K+ Pts</span>
              <span>•</span>
              <span className="text-emerald-400">5x Certs</span>
              <span>•</span>
              <span className="text-sky-300">12 Modules</span>
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-950/95 scroll-smooth">
            {messages.map((msg) => (
              <div 
                key={msg.id}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {/* Astro Avatar on left for bot responses */}
                {msg.sender === 'astro' && (
                  <div className="w-8 h-8 rounded-xl bg-sky-500/20 border border-sky-500/30 overflow-hidden shrink-0 mt-0.5">
                    <img 
                      src={chatbotKnowledge.astroTheme.avatarUrl}
                      alt="Astro"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                {/* Message Bubble */}
                <div className={`max-w-[85%] space-y-2.5 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  <div 
                    className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-sky-600 to-blue-600 text-white rounded-br-none shadow-md shadow-sky-500/20'
                        : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none shadow-md'
                    }`}
                  >
                    {/* Render message text with simple markdown-like bold/newline handling */}
                    <div className="whitespace-pre-line">
                      {msg.text}
                    </div>

                    {/* Render Code Snippet if present */}
                    {msg.codeSnippet && (
                      <div className="mt-3 rounded-xl bg-slate-950 border border-slate-800 p-2.5 font-mono text-xs overflow-x-auto">
                        <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-slate-800 text-[10px] text-slate-400">
                          <span className="uppercase text-sky-400 font-bold">{msg.codeSnippet.language}</span>
                          <button
                            onClick={() => handleCopyCode(msg.id, msg.codeSnippet!.code)}
                            className="flex items-center gap-1 text-slate-400 hover:text-white px-1.5 py-0.5 rounded bg-slate-900 cursor-pointer"
                          >
                            {copiedCodeId === msg.id ? (
                              <span className="text-emerald-400 flex items-center gap-1"><Check className="w-3 h-3" /> Copied</span>
                            ) : (
                              <span className="flex items-center gap-1"><Copy className="w-3 h-3" /> Copy</span>
                            )}
                          </button>
                        </div>
                        <pre className="text-slate-300 leading-relaxed">
                          <code>{msg.codeSnippet.code}</code>
                        </pre>
                      </div>
                    )}

                    {/* Action link button if provided */}
                    {msg.actionLink && (
                      <div className="mt-3 pt-2 border-t border-slate-800">
                        <button
                          onClick={() => handleActionLinkClick(msg.actionLink!)}
                          className="text-xs font-bold text-sky-400 hover:text-sky-300 flex items-center gap-1 bg-sky-500/10 px-2.5 py-1.5 rounded-lg border border-sky-500/20 cursor-pointer"
                        >
                          <span>{msg.actionLink.label}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Timestamp & Sender tag */}
                  <div className={`flex items-center gap-2 text-[10px] text-slate-500 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <span>{msg.sender === 'user' ? 'You' : 'Astro Mentor'}</span>
                    <span>•</span>
                    <span>{msg.timestamp}</span>
                  </div>

                  {/* Suggested Quick Prompts */}
                  {msg.suggestedPrompts && msg.suggestedPrompts.length > 0 && (
                    <div className="pt-1 flex flex-wrap gap-1.5">
                      {msg.suggestedPrompts.map((prompt, pIdx) => (
                        <button
                          key={pIdx}
                          onClick={() => handleSendMessage(prompt)}
                          className="px-2.5 py-1 rounded-lg bg-slate-900/90 hover:bg-sky-950/60 border border-slate-800 hover:border-sky-500/40 text-slate-300 hover:text-sky-200 text-[11px] font-medium transition-all text-left cursor-pointer flex items-center gap-1"
                        >
                          <Sparkles className="w-2.5 h-2.5 text-sky-400 shrink-0" />
                          <span>{prompt}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Live Typing Indicator */}
            {isTyping && (
              <div className="flex gap-3 items-start animate-in fade-in">
                <div className="w-8 h-8 rounded-xl bg-sky-500/20 border border-sky-500/30 overflow-hidden shrink-0 mt-0.5">
                  <img 
                    src={chatbotKnowledge.astroTheme.avatarUrl}
                    alt="Astro Thinking"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-slate-400 text-xs flex items-center gap-2">
                  <span className="text-sky-400 font-semibold">Astro is consulting Salesforce Trailhead...</span>
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Bottom Chat Input Form */}
          <div className="p-3 bg-slate-900 border-t border-slate-800 shrink-0">
            <div className="flex items-center gap-2 bg-slate-950 rounded-2xl border border-slate-800 p-1.5 focus-within:border-sky-500 transition-colors">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about 2025 Syllabus, Apex triggers, LWC, Agentforce, Certifications..."
                className="flex-1 bg-transparent px-3 py-2 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none"
              />

              <button
                onClick={() => handleSendMessage()}
                disabled={!inputValue.trim()}
                className={`p-2 rounded-xl transition-all flex items-center justify-center shrink-0 cursor-pointer ${
                  inputValue.trim()
                    ? 'bg-sky-500 hover:bg-sky-400 text-white shadow-md shadow-sky-500/30'
                    : 'bg-slate-800 text-slate-600 cursor-not-allowed'
                }`}
                title="Send query"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

            {/* Micro Helper Note */}
            <div className="mt-1.5 px-1 flex items-center justify-between text-[10px] text-slate-500">
              <span className="flex items-center gap-1">
                <SalesforceCloudLogo className="w-3 h-2.5 text-sky-500" />
                <span>Trained on Salesforce Platform 2025/2026 Curriculum</span>
              </span>
              <span>Press Enter ↵</span>
            </div>
          </div>

        </div>
      )}
    </>
  );
};
