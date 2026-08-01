import React, { useState } from 'react';
import { Sparkles, X, Send, Bot, User, CheckCircle2, ShieldCheck, RefreshCw, GraduationCap, Users, BookOpen } from 'lucide-react';

interface ErpDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ErpDemoModal: React.FC<ErpDemoModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'ai-assistant' | 'courses'>('dashboard');
  const [query, setQuery] = useState('');
  const [chatLog, setChatLog] = useState<{ sender: 'user' | 'ai'; text: string }[]>([
    {
      sender: 'ai',
      text: "👋 Welcome to the AI Student ERP Assistant module! Ask me about attendance alerts, course requirements, student performance analytics, or schedule updates."
    }
  ]);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSendQuery = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim() || loading) return;

    const userMsg = query.trim();
    setQuery('');
    setChatLog((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const res = await fetch('/api/erp-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: userMsg }),
      });
      const data = await res.json();
      setChatLog((prev) => [...prev, { sender: 'ai', text: data.reply || 'Request completed.' }]);
    } catch (err) {
      setChatLog((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: `[ERP Demo Mode] Processing "${userMsg}": Student Attendance is 94.2%. Enrolled in Java Full-Stack & System Design. Recommended next track: Spring Security & Gemini API Integration.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-4xl glass-panel rounded-3xl border border-white/20 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-800 flex items-center justify-between bg-gray-900/90">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-950 border border-purple-500/40 text-purple-400">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span>AI Student ERP System Demo</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-purple-950 text-purple-300 border border-purple-500/30">
                  Project 1 Interactive Preview
                </span>
              </h3>
              <p className="text-xs text-gray-400 font-mono">
                Java Spring Boot + React + MySQL + Gemini API Assistant Architecture
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="px-6 py-3 bg-gray-900/60 border-b border-gray-800 flex items-center gap-3">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              activeTab === 'dashboard'
                ? 'bg-cyan-500 text-white shadow-md'
                : 'bg-gray-800 text-gray-300 hover:text-white'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Student Dashboard</span>
          </button>

          <button
            onClick={() => setActiveTab('ai-assistant')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              activeTab === 'ai-assistant'
                ? 'bg-purple-600 text-white shadow-md'
                : 'bg-gray-800 text-gray-300 hover:text-white'
            }`}
          >
            <Bot className="w-4 h-4 text-purple-300" />
            <span>AI Assistant Module</span>
          </button>

          <button
            onClick={() => setActiveTab('courses')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              activeTab === 'courses'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-gray-800 text-gray-300 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Courses & Attendance</span>
          </button>
        </div>

        {/* Modal Content Area */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              
              {/* Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-[#070a14] border border-gray-800 space-y-1">
                  <div className="text-xs text-gray-400">Total Enrolled Students</div>
                  <div className="text-2xl font-bold text-white">1,248</div>
                  <div className="text-[11px] text-green-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> 98.4% Active Attendance Rate
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#070a14] border border-gray-800 space-y-1">
                  <div className="text-xs text-gray-400">Faculty Members</div>
                  <div className="text-2xl font-bold text-cyan-400">84</div>
                  <div className="text-[11px] text-gray-400">IT & CS Departments</div>
                </div>

                <div className="p-4 rounded-2xl bg-[#070a14] border border-gray-800 space-y-1">
                  <div className="text-xs text-gray-400">AI Assistant Queries Handled</div>
                  <div className="text-2xl font-bold text-purple-400">4,120+</div>
                  <div className="text-[11px] text-purple-300 font-mono">Powered by Gemini 3.6 Flash</div>
                </div>
              </div>

              {/* Sample Student Profile Card */}
              <div className="glass-panel rounded-2xl p-6 border border-white/10 space-y-4">
                <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-lg">
                      SP
                    </div>
                    <div>
                      <h4 className="font-bold text-white">Saptha Preethi S (Reg No: 2022IT104)</h4>
                      <span className="text-xs text-cyan-400 font-mono">B.Tech Information Technology — Final Year</span>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-green-950 text-green-300 border border-green-500/40 text-xs font-semibold">
                    Status: Good Standing
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-gray-900 border border-gray-800">
                    <span className="text-gray-400 block">Attendance</span>
                    <span className="text-sm font-bold text-white">94.2%</span>
                  </div>
                  <div className="p-3 rounded-xl bg-gray-900 border border-gray-800">
                    <span className="text-gray-400 block">CGPA</span>
                    <span className="text-sm font-bold text-cyan-400">8.85 / 10</span>
                  </div>
                  <div className="p-3 rounded-xl bg-gray-900 border border-gray-800">
                    <span className="text-gray-400 block">Active Credits</span>
                    <span className="text-sm font-bold text-white">160 Credits</span>
                  </div>
                  <div className="p-3 rounded-xl bg-gray-900 border border-gray-800">
                    <span className="text-gray-400 block">Placement Status</span>
                    <span className="text-sm font-bold text-purple-400">Eligible</span>
                  </div>
                </div>
              </div>

            </div>
          )}

          {activeTab === 'ai-assistant' && (
            <div className="space-y-4">
              <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/30 text-xs text-purple-200">
                💡 Test Saptha's AI Student ERP Assistant module. Ask sample questions like "What is my current attendance status?", "Summarize my Java Spring Boot course progress", or "Am I eligible for placement drives?".
              </div>

              {/* Chat Window */}
              <div className="h-64 overflow-y-auto bg-[#070a14] rounded-2xl p-4 border border-gray-800 space-y-3">
                {chatLog.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
                  >
                    <div className={`p-2 rounded-xl text-white ${msg.sender === 'user' ? 'bg-cyan-600' : 'bg-purple-900/80 border border-purple-500/40'}`}>
                      {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-purple-300" />}
                    </div>
                    <div className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-cyan-950 text-cyan-100 border border-cyan-500/30'
                        : 'bg-gray-900 text-gray-200 border border-gray-800'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex items-center gap-2 text-xs text-purple-400 font-mono">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Gemini AI is generating ERP insights...</span>
                  </div>
                )}
              </div>

              {/* Input Form */}
              <form onSubmit={handleSendQuery} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ask the AI ERP Assistant..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs flex items-center gap-1.5 shadow-md shadow-purple-500/20"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </form>
            </div>
          )}

          {activeTab === 'courses' && (
            <div className="space-y-4">
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Registered Courses & Attendance</h4>
              <div className="space-y-3">
                {[
                  { code: "CS401", title: "Java Full-Stack Web Architecture", credits: 4, attendance: "96%", grade: "S Grade" },
                  { code: "CS402", title: "Enterprise Database Systems (MySQL)", credits: 4, attendance: "94%", grade: "A+ Grade" },
                  { code: "CS403", title: "Artificial Intelligence & LLMs", credits: 3, attendance: "95%", grade: "S Grade" },
                  { code: "CS404", title: "Site Reliability & Alert Automation", credits: 3, attendance: "92%", grade: "A Grade" },
                ].map((c) => (
                  <div key={c.code} className="p-4 rounded-xl bg-[#070a14] border border-gray-800 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-cyan-400 font-mono font-bold mr-2">{c.code}</span>
                      <span className="text-white font-semibold">{c.title}</span>
                      <span className="text-gray-400 block text-[11px] mt-0.5">{c.credits} Credits</span>
                    </div>
                    <div className="text-right">
                      <span className="text-green-400 font-bold block">{c.attendance}</span>
                      <span className="text-purple-300 text-[11px] font-mono">{c.grade}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
