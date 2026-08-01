import React from 'react';
import { EDUCATION_DATA } from '../data/portfolioData';
import { GraduationCap, BookOpen, Calendar, Award, CheckCircle2, Sparkles } from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 relative bg-[#0e1422]/60 border-t border-b border-gray-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-semibold tracking-wider uppercase">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Qualification</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education
          </h2>
          <p className="text-gray-400 text-base leading-relaxed">
            Strong foundational Computer Science & Information Technology background focused on software engineering principles.
          </p>
        </div>

        {/* Education Card Spec */}
        <div className="max-w-3xl mx-auto">
          <div className="glass-panel glass-panel-hover rounded-3xl p-8 sm:p-10 border border-white/10 space-y-6 relative">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-800 pb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center font-bold text-white shadow-lg shrink-0">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{EDUCATION_DATA.degree}</h3>
                  <p className="text-sm font-semibold text-cyan-400 mt-0.5">
                    Branch: {EDUCATION_DATA.branch}
                  </p>
                  <p className="text-xs text-gray-400 font-mono mt-0.5">
                    Status: {EDUCATION_DATA.status}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-start sm:items-end gap-2">
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-950/80 border border-amber-500/40 text-amber-300 text-sm font-bold font-mono">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>CGPA: {EDUCATION_DATA.cgpa}</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-gray-900 border border-gray-800 text-xs text-gray-300 font-mono">
                  <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Expected Graduation: {EDUCATION_DATA.expectedGraduation}</span>
                </div>
              </div>
            </div>

            {/* Structured Specifications Details Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#070a14] border border-gray-800">
                <span className="text-gray-400 block font-mono text-[11px]">Degree</span>
                <span className="font-bold text-white">{EDUCATION_DATA.degree}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#070a14] border border-gray-800">
                <span className="text-gray-400 block font-mono text-[11px]">Branch</span>
                <span className="font-bold text-cyan-400">{EDUCATION_DATA.branch}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#070a14] border border-gray-800">
                <span className="text-gray-400 block font-mono text-[11px]">Status</span>
                <span className="font-bold text-white">{EDUCATION_DATA.status}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#070a14] border border-gray-800">
                <span className="text-gray-400 block font-mono text-[11px]">CGPA</span>
                <span className="font-bold text-amber-300">{EDUCATION_DATA.cgpa}</span>
              </div>
            </div>

            {/* Coursework Grid */}
            <div className="space-y-4 pt-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-cyan-400" />
                <span>Core Information Technology Coursework</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {EDUCATION_DATA.relevantCoursework.map((course, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#070a14] border border-gray-800 flex items-center gap-3 text-xs text-gray-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{course}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Placement & Academic Focus Note */}
            <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/20 text-xs text-cyan-200 flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-cyan-400 shrink-0" />
              <span>Actively preparing for Software Engineering placement drives (2027 batch), focusing on Java Full-Stack architecture, Spring Boot microservices, and DSA problem-solving.</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
