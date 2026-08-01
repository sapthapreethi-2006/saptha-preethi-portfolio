import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ArrowUp, Github, Linkedin, Mail, Heart, Code2 } from 'lucide-react';

interface FooterProps {
  onOpenResume: () => void;
  showToast: (msg: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume, showToast }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    showToast("Email address copied to clipboard!");
  };

  return (
    <footer className="bg-[#070a14] border-t border-gray-800/80 pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-gray-800/80">
          
          {/* Brand */}
          <div className="space-y-2">
            <a href="#" className="flex items-center gap-2 font-bold text-white text-xl">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-xs text-white">
                <Code2 className="w-4 h-4" />
              </div>
              <span>Saptha Preethi S</span>
            </a>
            <p className="text-xs text-gray-400 max-w-sm">
              Information Technology Student | Java Full Stack Developer | Problem Solver | AI Enthusiast.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center gap-6 text-xs text-gray-300">
            <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
            <a href="#internship" className="hover:text-cyan-400 transition-colors">Infosys Internship</a>
            <a href="#education" className="hover:text-cyan-400 transition-colors">Education</a>
            <button onClick={onOpenResume} className="hover:text-cyan-400 transition-colors">ATS Resume</button>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </div>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <button
              onClick={copyEmail}
              className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all"
              title="Copy Email"
            >
              <Mail className="w-4 h-4" />
            </button>
            
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-cyan-950 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-900 transition-all ml-2"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <div>
            © 2026 Saptha Preethi S. All rights reserved.
          </div>
          <div className="flex items-center gap-1.5">
            <span>Built with React, Tailwind CSS, Spring Boot architecture & Gemini AI</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
