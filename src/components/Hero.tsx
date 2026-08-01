import React, { useState, useEffect } from 'react';
import { PERSONAL_INFO, HERO_BADGES } from '../data/portfolioData';
import { FileText, ArrowRight, Github, Linkedin, Mail, Sparkles, Terminal, ShieldCheck, Award, GraduationCap, Code2 } from 'lucide-react';

interface HeroProps {
  onOpenResume: () => void;
  onOpenAiChat: () => void;
  showToast: (msg: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onOpenAiChat, showToast }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullRole = PERSONAL_INFO.roles[roleIndex];
    let timer: NodeJS.Timeout;

    if (!isDeleting && currentText.length < fullRole.length) {
      timer = setTimeout(() => {
        setCurrentText(fullRole.substring(0, currentText.length + 1));
      }, 90);
    } else if (isDeleting && currentText.length > 0) {
      timer = setTimeout(() => {
        setCurrentText(fullRole.substring(0, currentText.length - 1));
      }, 45);
    } else if (!isDeleting && currentText.length === fullRole.length) {
      timer = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && currentText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.roles.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex]);

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    showToast("Email address copied to clipboard!");
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-36 md:pb-24 overflow-hidden">
      {/* Glow Orbs & Grid Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-600/20 via-blue-600/15 to-purple-600/20 rounded-full blur-[130px] pointer-events-none animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-500/40 text-cyan-300 text-xs font-semibold tracking-wide shadow-lg shadow-cyan-950/50">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
              <span>{PERSONAL_INFO.availability}</span>
            </div>

            {/* Title & Name */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Hi, I'm{' '}
                <span className="text-gradient">
                  {PERSONAL_INFO.name}
                </span>
              </h1>
              
              {/* Typing Role */}
              <div className="h-10 sm:h-12 flex items-center justify-center lg:justify-start">
                <span className="text-xl sm:text-2xl font-bold text-cyan-300 font-mono tracking-wide">
                  {currentText}
                  <span className="animate-pulse text-cyan-400">|</span>
                </span>
              </div>
            </div>

            {/* Short Intro */}
            <p className="text-base sm:text-lg text-gray-300 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {PERSONAL_INFO.shortIntro}
            </p>

            {/* Premium Achievement Badges Bar (Requested Spec) */}
            <div className="pt-2">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-cyan-400 block mb-2.5">
                Key Highlights & Verified Credentials
              </span>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                {HERO_BADGES.map((badge, idx) => (
                  <div
                    key={idx}
                    className={`px-3 py-1.5 rounded-xl bg-gradient-to-r ${badge.color} border text-xs font-semibold flex items-center gap-1.5 shadow-sm hover:scale-105 transition-transform`}
                  >
                    <span className="text-sm">{badge.icon}</span>
                    <span>{badge.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                id="hero-projects-btn"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-semibold text-sm shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all"
              >
                <span>Explore Featured Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                id="hero-resume-btn"
                onClick={onOpenResume}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gray-900 hover:bg-gray-800 border border-cyan-500/40 text-cyan-300 font-semibold text-sm transition-all shadow-md hover:border-cyan-400"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>ATS Resume</span>
              </button>

              <button
                id="hero-ai-chat-btn"
                onClick={onOpenAiChat}
                className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-purple-950/60 hover:bg-purple-900/80 border border-purple-500/40 text-purple-200 font-medium text-sm transition-all shadow-md"
              >
                <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
                <span>Ask AI Assistant</span>
              </button>
            </div>

            {/* Social Links & Quick Email */}
            <div className="pt-2 flex items-center justify-center lg:justify-start gap-4 text-gray-400 text-sm">
              <span className="text-xs uppercase tracking-wider font-semibold text-gray-500">Profiles:</span>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-cyan-400 hover:border-cyan-500/50 transition-all cursor-pointer"
                title="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-gray-900 border border-gray-800 text-gray-300 hover:text-cyan-400 hover:border-cyan-500/50 transition-all cursor-pointer"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={PERSONAL_INFO.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-gray-900 border border-gray-800 text-orange-400 hover:text-orange-300 hover:border-orange-500/50 transition-all cursor-pointer"
                title="LeetCode Profile (200+ Solved)"
              >
                <Code2 className="w-5 h-5" />
              </a>
              <button
                onClick={copyEmail}
                className="p-2.5 rounded-lg bg-gray-900 border border-gray-800 text-gray-300 hover:text-cyan-400 hover:border-cyan-500/50 transition-all flex items-center gap-1.5 text-xs font-medium cursor-pointer"
                title="Copy Email Address"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span className="hidden sm:inline">Copy Email</span>
              </button>
            </div>

          </div>

          {/* Glowing Developer Card Visual */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              
              {/* Outer Glow Ring */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 opacity-60 blur-lg animate-pulse-slow" />

              {/* Card Container */}
              <div className="relative glass-panel rounded-3xl p-6 sm:p-8 space-y-6 border border-white/10 shadow-2xl">
                
                {/* Header Badge */}
                <div className="flex items-center justify-between border-b border-gray-800 pb-4">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-cyan-400" />
                    <span className="text-xs font-mono text-gray-400">saptha-developer-profile.java</span>
                  </div>
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                </div>

                {/* Developer Persona Card */}
                <div className="flex items-center gap-4">
                  <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 flex items-center justify-center font-bold text-2xl text-white shadow-xl shrink-0">
                    <span>SP</span>
                    <div className="absolute -bottom-1 -right-1 p-1 bg-green-500 rounded-full ring-4 ring-[#0b0f19]" title="Eligible for 2027 Placement Drives" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Saptha Preethi S</h3>
                    <p className="text-xs text-cyan-400 font-mono font-semibold">B.Tech IT Student (2027 Batch)</p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2 py-0.5 rounded bg-amber-950/80 border border-amber-500/40 text-amber-300 font-bold font-mono">
                        CGPA 8.3
                      </span>
                      <span className="px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 font-mono">
                        Infosys Intern
                      </span>
                    </div>
                  </div>
                </div>

                {/* Key Achievements Grid */}
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">Verified Credentials</span>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-gray-900/90 border border-gray-800 flex items-center gap-2 text-gray-200">
                      <Award className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>HackerRank Java 4★</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-gray-900/90 border border-gray-800 flex items-center gap-2 text-gray-200">
                      <GraduationCap className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span>NPTEL Java Elite</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-gray-900/90 border border-gray-800 flex items-center gap-2 text-gray-200">
                      <Code2 className="w-4 h-4 text-orange-400 shrink-0" />
                      <span>200+ LeetCode Solved</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-gray-900/90 border border-gray-800 flex items-center gap-2 text-gray-200">
                      <ShieldCheck className="w-4 h-4 text-purple-400 shrink-0" />
                      <span>Java Full-Stack</span>
                    </div>
                  </div>
                </div>

                {/* Snippet Card */}
                <div className="bg-[#070a12] rounded-xl p-3.5 border border-gray-800/80 font-mono text-xs text-gray-300 space-y-1">
                  <div className="text-cyan-400">// Software Engineer Candidate</div>
                  <div><span className="text-purple-400">public class</span> <span className="text-yellow-300">Developer</span> &#123;</div>
                  <div className="pl-4 text-gray-400">double cgpa = <span className="text-amber-300">8.3</span>;</div>
                  <div className="pl-4 text-gray-400">int gradYear = <span className="text-cyan-300">2027</span>;</div>
                  <div className="pl-4 text-gray-400">boolean leetcodeReady = <span className="text-emerald-300">true</span>; // 200+</div>
                  <div>&#125;</div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
