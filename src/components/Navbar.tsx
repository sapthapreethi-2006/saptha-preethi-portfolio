import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, Sparkles, Code2 } from 'lucide-react';

interface NavbarProps {
  onOpenResume: () => void;
  onToggleAiChat: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, onToggleAiChat }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Infosys Internship', href: '#internship' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Coding Profiles', href: '#coding-profiles' },
    { name: 'Education', href: '#education' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0b0f19]/90 backdrop-blur-md border-b border-cyan-500/20 py-3 shadow-lg shadow-black/40'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Logo */}
        <a
          href="#"
          id="nav-logo"
          className="flex items-center gap-2 group cursor-pointer text-left shrink-0"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600 flex items-center justify-center font-bold text-white shadow-lg shadow-cyan-500/25 group-hover:scale-105 transition-transform">
            <Code2 className="w-5 h-5 text-cyan-200" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-white group-hover:text-cyan-400 transition-colors">
              Saptha Preethi S
            </span>
            <span className="block text-[11px] text-cyan-400/90 font-mono font-semibold">
              B.Tech IT | CGPA 8.3
            </span>
          </div>
        </a>

        {/* Desktop Nav Items */}
        <div className="hidden xl:flex items-center gap-5">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-semibold text-gray-300 hover:text-cyan-400 transition-colors tracking-wide hover:underline underline-offset-4 whitespace-nowrap"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <button
            id="nav-ai-chat-btn"
            onClick={onToggleAiChat}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-purple-950/50 border border-purple-500/40 text-purple-300 hover:text-white hover:bg-purple-900/60 hover:border-purple-400 transition-all text-xs font-semibold shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
            <span>AI Assistant</span>
          </button>

          <button
            id="nav-resume-btn"
            onClick={onOpenResume}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-semibold text-xs shadow-md shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>ATS Resume</span>
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex xl:hidden items-center gap-2">
          <button
            id="mobile-resume-quick"
            onClick={onOpenResume}
            className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs flex items-center gap-1 font-semibold"
          >
            <FileText className="w-4 h-4 text-cyan-400" />
            <span>Resume</span>
          </button>
          
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-lg bg-gray-800/80 border border-gray-700 text-gray-300 hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#0b0f19]/95 backdrop-blur-xl border-b border-gray-800 px-4 pt-3 pb-6 space-y-2 mt-2 max-h-[80vh] overflow-y-auto">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-gray-200 hover:text-cyan-400 hover:bg-gray-800/50 rounded-lg px-3 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onToggleAiChat();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-purple-900/40 border border-purple-500/40 text-purple-200 text-xs font-semibold"
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Ask Preethi's AI Assistant</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white text-xs font-semibold shadow-md"
            >
              <FileText className="w-4 h-4" />
              <span>Download / View ATS Resume</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
