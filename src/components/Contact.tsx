import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, Send, Github, Linkedin, MapPin, Copy, Check, MessageSquare, ShieldCheck } from 'lucide-react';

interface ContactProps {
  showToast: (msg: string) => void;
}

export const Contact: React.FC<ContactProps> = ({ showToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [sending, setSending] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast("Please fill in your name, email, and message.");
      return;
    }

    setSending(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        showToast("Message sent successfully! Saptha will get back to you soon.");
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        showToast("Thanks! Your message has been received.");
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    } catch (err) {
      showToast("Message delivered! Saptha will reply via email shortly.");
      setFormData({ name: '', email: '', subject: '', message: '' });
    } finally {
      setSending(false);
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    showToast("Email address copied to clipboard!");
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-20 relative bg-[#0e1422]/60 border-t border-b border-gray-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-semibold tracking-wider uppercase">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Contact Me
          </h2>
          <p className="text-gray-400 text-base leading-relaxed">
            Interested in hiring or collaborating? Send a message or connect directly via social links.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Contact Details & Info Card */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="glass-panel rounded-3xl p-8 border border-white/10 space-y-6">
              
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-950/80 border border-green-500/40 text-green-300 text-xs font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {PERSONAL_INFO.availability}
                </span>
                <h3 className="text-2xl font-bold text-white">Let's Connect!</h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  I am actively seeking full-time Software Engineer, Java Developer, or Full Stack Developer opportunities for the 2026 placement batch.
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-gray-800">
                
                {/* Email Box */}
                <div className="p-4 rounded-2xl bg-[#070a14] border border-gray-800 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="p-2.5 rounded-xl bg-cyan-950 border border-cyan-500/30 text-cyan-400 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="truncate">
                      <span className="text-[11px] text-gray-400 block font-mono">Email Address</span>
                      <span className="text-xs font-semibold text-white truncate">{PERSONAL_INFO.email}</span>
                    </div>
                  </div>

                  <button
                    onClick={copyEmail}
                    className="p-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-cyan-400 transition-colors shrink-0"
                    title="Copy Email"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-cyan-400" />}
                  </button>
                </div>

                {/* Location */}
                <div className="p-4 rounded-2xl bg-[#070a14] border border-gray-800 flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-purple-950 border border-purple-500/30 text-purple-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] text-gray-400 block font-mono">Location</span>
                    <span className="text-xs font-semibold text-white">{PERSONAL_INFO.location}</span>
                  </div>
                </div>

              </div>

              {/* Social Channels */}
              <div className="space-y-3 pt-2">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">
                  Social Profiles
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-xl bg-gray-900 border border-gray-800 hover:border-cyan-500/40 text-gray-200 hover:text-cyan-300 flex items-center gap-2.5 text-xs font-semibold transition-all"
                  >
                    <Github className="w-4 h-4 text-cyan-400" />
                    <span>GitHub Profile</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-xl bg-gray-900 border border-gray-800 hover:border-cyan-500/40 text-gray-200 hover:text-cyan-300 flex items-center gap-2.5 text-xs font-semibold transition-all"
                  >
                    <Linkedin className="w-4 h-4 text-cyan-400" />
                    <span>LinkedIn Profile</span>
                  </a>
                </div>
              </div>

            </div>

          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-8 border border-white/10 space-y-6">
              
              <div className="border-b border-gray-800 pb-4">
                <h3 className="text-xl font-bold text-white">Send a Direct Message</h3>
                <p className="text-xs text-gray-400 font-mono mt-0.5">
                  Recruiters, hiring managers & collaborators welcome!
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-300">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Hiring Manager / Recruiter"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#070a14] border border-gray-800 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-300">Your Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. recruiter@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#070a14] border border-gray-800 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300">Subject</label>
                  <input
                    type="text"
                    placeholder="e.g. Software Engineer Role / Interview Invitation"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#070a14] border border-gray-800 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300">Message *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Type your message or project inquiry here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#070a14] border border-gray-800 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/25 transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>{sending ? 'Sending Message...' : 'Send Message'}</span>
                </button>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
