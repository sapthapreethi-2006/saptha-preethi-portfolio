import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsSection } from './components/StatsSection';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Internship } from './components/Internship';
import { Certifications } from './components/Certifications';
import { CodingProfiles } from './components/CodingProfiles';
import { Education } from './components/Education';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AtsResumeModal } from './components/AtsResumeModal';
import { ErpDemoModal } from './components/ErpDemoModal';
import { AiAssistantWidget } from './components/AiAssistantWidget';
import { Toast } from './components/Toast';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [erpDemoOpen, setErpDemoOpen] = useState(false);
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Scroll Progress Calculator
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(currentProgress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-gray-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black relative">
      
      {/* Scroll Progress Bar at Top */}
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 z-50 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Navigation Bar */}
      <Navbar
        onOpenResume={() => setResumeOpen(true)}
        onToggleAiChat={() => setAiChatOpen(!aiChatOpen)}
      />

      {/* Main Content Flow */}
      <main className="flex-1">
        <Hero
          onOpenResume={() => setResumeOpen(true)}
          onOpenAiChat={() => setAiChatOpen(true)}
          showToast={showToast}
        />
        
        {/* Animated Statistics Metric Counter Bar */}
        <StatsSection />
        
        <About />
        <Skills />
        <Projects onOpenErpDemo={() => setErpDemoOpen(true)} />
        <Internship />
        
        {/* New Certifications Section */}
        <Certifications />
        
        {/* New Coding Profiles Section */}
        <CodingProfiles />
        
        <Education />
        <Achievements />
        <Contact showToast={showToast} />
      </main>

      {/* Footer */}
      <Footer
        onOpenResume={() => setResumeOpen(true)}
        showToast={showToast}
      />

      {/* Modals & Interactive Widgets */}
      <AtsResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        showToast={showToast}
      />

      <ErpDemoModal
        isOpen={erpDemoOpen}
        onClose={() => setErpDemoOpen(false)}
      />

      <AiAssistantWidget
        isOpen={aiChatOpen}
        onClose={() => setAiChatOpen(false)}
        onToggle={() => setAiChatOpen(!aiChatOpen)}
      />

      {/* Notification Toast */}
      <Toast
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />

    </div>
  );
}
