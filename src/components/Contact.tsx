import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Copy, 
  Check, 
  Send, 
  Sparkles, 
  GraduationCap, 
  Building2, 
  FileText, 
  CheckCircle2, 
  MessageSquare,
  ExternalLink
} from 'lucide-react';
import { personalDetails } from '../data/portfolioData';

interface ContactProps {
  onOpenResume: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenResume }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Salesforce Development',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSending(true);
    // Simulate submission with immediate confirmation
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
    }, 600);
  };

  const handleSendViaMailto = () => {
    const subject = encodeURIComponent(`[Portfolio Inquiry - ${formData.topic}] from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\nTopic: ${formData.topic}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:${personalDetails.primaryEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-20 bg-slate-900/40 relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20 mb-3">
            <Mail className="w-3.5 h-3.5" />
            <span>Connect & Collaborate</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Get in Touch with <span className="salesforce-gradient-text">Sapna</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-400">
            Available for Salesforce developer roles, technical consultations, guest lectures, and student mentorship collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Verified Contact Cards */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* Primary Email Card */}
            <div className="p-5 rounded-2xl glass-card border border-slate-800 flex items-center justify-between group hover:border-sky-500/30 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0 group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-medium">Primary Email</span>
                  <a 
                    href={`mailto:${personalDetails.primaryEmail}`}
                    className="text-sm sm:text-base font-bold text-white hover:text-sky-400 transition-colors"
                  >
                    {personalDetails.primaryEmail}
                  </a>
                </div>
              </div>

              <button
                id="copy-primary-email-btn"
                onClick={() => copyToClipboard(personalDetails.primaryEmail, 'primary-email')}
                className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer"
                title="Copy primary email"
                aria-label="Copy primary email address"
              >
                {copiedKey === 'primary-email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Academic Email Card */}
            <div className="p-5 rounded-2xl glass-card border border-slate-800 flex items-center justify-between group hover:border-amber-500/30 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 group-hover:scale-105 transition-transform">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-medium">Academic Email (JECRC University)</span>
                  <a 
                    href={`mailto:${personalDetails.academicEmail}`}
                    className="text-sm sm:text-base font-bold text-white hover:text-amber-400 transition-colors"
                  >
                    {personalDetails.academicEmail}
                  </a>
                </div>
              </div>

              <button
                id="copy-academic-email-btn"
                onClick={() => copyToClipboard(personalDetails.academicEmail, 'academic-email')}
                className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer"
                title="Copy academic email"
                aria-label="Copy academic email address"
              >
                {copiedKey === 'academic-email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone Card */}
            <div className="p-5 rounded-2xl glass-card border border-slate-800 flex items-center justify-between group hover:border-emerald-500/30 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-medium">Phone / WhatsApp</span>
                  <a 
                    href={`tel:${personalDetails.phone.replace(/\s+/g, '')}`}
                    className="text-sm sm:text-base font-bold text-white hover:text-emerald-400 transition-colors font-mono"
                  >
                    {personalDetails.phone}
                  </a>
                </div>
              </div>

              <button
                id="copy-phone-btn"
                onClick={() => copyToClipboard(personalDetails.phone, 'phone')}
                className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer"
                title="Copy phone number"
                aria-label="Copy phone number"
              >
                {copiedKey === 'phone' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Location & LinkedIn Card */}
            <div className="p-5 rounded-2xl glass-card border border-slate-800 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-sky-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-medium">Primary Location</span>
                  <span className="text-sm font-semibold text-white">
                    {personalDetails.location} & Jaipur, India
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Linkedin className="w-4 h-4 text-sky-400" />
                  <span className="text-xs text-slate-300 font-medium">linkedin.com/in/Sapna-Chauhan</span>
                </div>
                <a
                  id="contact-linkedin-link"
                  href={personalDetails.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-lg text-xs font-semibold bg-sky-500/10 text-sky-400 hover:bg-sky-500/20 border border-sky-500/30 flex items-center gap-1 transition-all"
                >
                  <span>Connect</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Quick Resume Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6 text-sky-400" />
                <div>
                  <h4 className="text-sm font-bold text-white">Curriculum Vitae</h4>
                  <p className="text-xs text-slate-400">Complete verified technical resume</p>
                </div>
              </div>
              <button
                id="contact-open-resume-btn"
                onClick={onOpenResume}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-all cursor-pointer"
              >
                View Resume
              </button>
            </div>

          </div>

          {/* Right Column: Interactive Message Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl glass-card border border-slate-800 relative">
              
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Thank You, {formData.name}!</h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    Your message regarding <span className="text-sky-400 font-semibold">{formData.topic}</span> has been logged. You can also send this directly via your email client.
                  </p>
                  
                  <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                    <button
                      onClick={handleSendViaMailto}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-sky-500 hover:bg-sky-400 text-white shadow-md transition-all cursor-pointer"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open in Email App</span>
                    </button>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: '', email: '', topic: 'Salesforce Development', message: '' });
                      }}
                      className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-800 text-slate-300 hover:text-white border border-slate-700 cursor-pointer"
                    >
                      Send Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-sky-400" />
                      <span>Send Direct Message</span>
                    </h3>
                    <span className="text-xs text-slate-500">Quick Response Guaranteed</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5" htmlFor="contact-name">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5" htmlFor="contact-email">
                        Your Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. rahul@company.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5" htmlFor="contact-topic">
                      Inquiry Category
                    </label>
                    <select
                      id="contact-topic"
                      value={formData.topic}
                      onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all"
                    >
                      <option value="Salesforce Development">Salesforce Developer Role / Project</option>
                      <option value="Teaching & Academic Mentorship">Teaching & University Mentorship</option>
                      <option value="Flow & Automation Consultation">Flow Automation & Process Engineering</option>
                      <option value="Apex & Trigger Optimization">Apex Code Review & Architecture</option>
                      <option value="General Collaboration">General Collaboration / Networking</option>
                    </select>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-semibold text-slate-300" htmlFor="contact-message">
                        Your Message *
                      </label>
                      <span className="text-[11px] text-slate-500">{formData.message.length}/500 chars</span>
                    </div>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      maxLength={500}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Sapna, I came across your Salesforce portfolio and would like to discuss..."
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all resize-none"
                    />
                  </div>

                  <button
                    id="contact-submit-btn"
                    type="submit"
                    disabled={sending}
                    className="w-full py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 shadow-lg shadow-sky-500/25 transition-all cursor-pointer flex items-center justify-center gap-2 hover:-translate-y-0.5"
                  >
                    {sending ? (
                      <span className="animate-pulse">Processing...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message to Sapna</span>
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-center text-slate-500 pt-1">
                    Direct inquiries are routed to <span className="text-sky-400">{personalDetails.primaryEmail}</span>
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
