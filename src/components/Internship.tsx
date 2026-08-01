import React from 'react';
import { INTERNSHIP_DATA } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle2, Award, ShieldCheck, Building2, Terminal } from 'lucide-react';

export const Internship: React.FC = () => {
  return (
    <section id="internship" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-500/40 text-blue-300 text-xs font-bold tracking-wider uppercase shadow-lg shadow-blue-950/50">
            <Briefcase className="w-3.5 h-3.5 text-blue-400" />
            <span>Featured Corporate Internship — Infosys Springboard</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Infosys Corporate Internship & 4+ Roles
          </h2>
          <p className="text-gray-400 text-base leading-relaxed">
            Highlighting key corporate internship milestone at <strong className="text-cyan-300">Infosys Springboard</strong> alongside 4+ internship & development roles.
          </p>
        </div>

        {/* Timeline Graphic Card */}
        <div className="max-w-4xl mx-auto">
          <div className="glass-panel glass-panel-hover rounded-3xl p-8 sm:p-10 border border-white/10 space-y-8 relative overflow-hidden">
            
            {/* Top Accent Gradient Bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600" />

            {/* Company & Role Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-800/80 pb-6">
              
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center font-bold text-2xl text-white shadow-lg shadow-blue-500/25 shrink-0">
                  <Building2 className="w-8 h-8 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-2xl font-bold text-white">{INTERNSHIP_DATA.company}</h3>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-green-950/80 border border-green-500/40 text-green-300 text-xs font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Completed
                    </span>
                  </div>
                  <p className="text-cyan-400 font-mono text-sm font-semibold mt-0.5">
                    Role: {INTERNSHIP_DATA.role}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Project: <span className="text-gray-200 font-medium">{INTERNSHIP_DATA.projectWorkedOn}</span>
                  </p>
                </div>
              </div>

              {/* Date & Location Pills */}
              <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2 text-xs text-gray-400 font-mono">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-900 border border-gray-800">
                  <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{INTERNSHIP_DATA.duration}</span>
                </div>
                {INTERNSHIP_DATA.location && (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-900 border border-gray-800">
                    <MapPin className="w-3.5 h-3.5 text-purple-400" />
                    <span>{INTERNSHIP_DATA.location}</span>
                  </div>
                )}
              </div>

            </div>

            {/* Key Responsibilities */}
            <div className="space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span>Responsibilities & Contributions</span>
              </h4>

              <div className="grid grid-cols-1 gap-3">
                {INTERNSHIP_DATA.responsibilities.map((resp, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-[#070a14] border border-gray-800/80 flex items-start gap-3 text-xs sm:text-sm text-gray-200 hover:border-cyan-500/30 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{resp}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Highlights Banner */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-blue-950/30 to-purple-950/40 border border-cyan-500/30 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-cyan-300">
                <Award className="w-4 h-4 text-cyan-400" />
                <span>Internship Key Takeaway</span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                Demonstrated full-stack ownership by connecting Spring Boot micro-services with a responsive React dashboard, establishing end-to-end CRUD workflows and secure authentication.
              </p>
            </div>

            {/* Applied Tech Stack */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">
                Technologies Applied
              </span>
              <div className="flex flex-wrap gap-2">
                {INTERNSHIP_DATA.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg bg-gray-900 border border-gray-700/80 text-cyan-300 text-xs font-mono font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
