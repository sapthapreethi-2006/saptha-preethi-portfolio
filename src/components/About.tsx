import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Server, Layout, Sparkles, CheckCircle2, UserCheck, GraduationCap, Award, Code2, ShieldCheck } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 relative bg-[#0e1422]/60 border-t border-b border-gray-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-semibold tracking-wider uppercase">
            <UserCheck className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Information Technology Candidate & Java Developer
          </h2>
          <p className="text-gray-400 text-base leading-relaxed">
            Combining academic excellence, competitive coding rigor, and enterprise internship experience.
          </p>
        </div>

        {/* Narrative & Highlights Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          
          {/* Main Story Box */}
          <div className="lg:col-span-7 glass-panel rounded-3xl p-8 border border-white/10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Background & Placement Objective</h3>
                  <p className="text-xs text-cyan-400 font-mono">B.Tech IT (2023 – 2027) | CGPA 8.3 / 10</p>
                </div>
              </div>

              <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                I am a final-year B.Tech Information Technology student graduating in <strong>2027</strong> with a strong academic standing of <strong>8.3 CGPA</strong>. My technical focus centers on full-stack application development using <strong>Java, Spring Boot, RESTful APIs, React.js, and MySQL</strong>.
              </p>

              <div className="p-4 rounded-2xl bg-[#070a14] border border-cyan-500/20 text-cyan-100 text-sm font-sans leading-relaxed flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-cyan-400 shrink-0" />
                <span>
                  <strong>Infosys Internship Alumna:</strong> Developed the <em>SmartShelfX Inventory Platform</em> during my corporate internship with Infosys Springboard, delivering microservices and optimized queries.
                </span>
              </div>

              <p className="text-gray-300 leading-relaxed text-sm">
                Beyond coursework, I am dedicated to continuous problem-solving, having solved <strong>200+ problems on LeetCode</strong>, earned a <strong>4-Star Java Badge on HackerRank</strong>, and achieved the <strong>NPTEL Elite Certificate in Java</strong>.
              </p>
            </div>

            {/* Quick Credentials Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-4 border-t border-gray-800 text-xs">
              <div className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 text-amber-300 font-semibold font-mono flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
                <span>CGPA 8.3 / 10</span>
              </div>
              <div className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 text-orange-300 font-semibold font-mono flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-orange-400" />
                <span>LeetCode 200+</span>
              </div>
              <div className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 text-emerald-300 font-semibold font-mono flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-emerald-400" />
                <span>HackerRank 4★</span>
              </div>
              <div className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 text-cyan-300 font-semibold font-mono flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-cyan-400" />
                <span>NPTEL Elite</span>
              </div>
              <div className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 text-blue-300 font-semibold font-mono flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>Infosys Intern</span>
              </div>
              <div className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 text-purple-300 font-semibold font-mono flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                <span>AI Enthusiast</span>
              </div>
            </div>
          </div>

          {/* Core Focus Pillar Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {[
              {
                icon: Server,
                title: "Backend Engineering",
                tech: "Java, Spring Boot, REST APIs, MySQL",
                desc: "Designing modular micro-services, REST endpoints, and optimized relational database schemas with 35%+ speed gains."
              },
              {
                icon: Layout,
                title: "Frontend Development",
                tech: "React.js, JavaScript, Tailwind CSS",
                desc: "Crafting modern interactive client UIs with responsive layouts, state handling, and seamless API integrations."
              },
              {
                icon: Sparkles,
                title: "Practical AI Solutions",
                tech: "Google Gemini API, Smart Chatbots",
                desc: "Embedding Large Language Models into enterprise workflows for intelligent academic assistance and incident response."
              }
            ].map((card, idx) => (
              <div
                key={idx}
                className="glass-panel glass-panel-hover rounded-2xl p-6 border border-white/5 space-y-2 flex flex-col justify-center"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-purple-950/60 border border-purple-500/30 text-purple-300">
                    <card.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">{card.title}</h4>
                    <span className="text-xs text-cyan-400 font-mono block">{card.tech}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed pt-1">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

        </div>

        {/* Focus Areas Cloud */}
        <div className="glass-panel rounded-2xl p-6 border border-white/5">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4 text-center">
            Key Technologies & Domain Competencies
          </h4>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {[
              "Java", "Spring Boot", "React.js", "REST APIs", "MySQL", "Gemini API",
              "Data Structures & Algorithms", "200+ LeetCode", "HackerRank 4-Star", "NPTEL Elite Java",
              "Infosys Internship", "Git & GitHub", "Object-Oriented Programming", "DBMS", "SDLC"
            ].map((skill, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 rounded-lg bg-gray-900/90 border border-gray-700/80 text-gray-200 text-xs font-semibold hover:border-cyan-400 hover:text-cyan-300 transition-colors shadow-sm cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
