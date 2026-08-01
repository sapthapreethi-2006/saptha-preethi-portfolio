import React from 'react';
import { STATS_DATA } from '../data/portfolioData';
import { Code2, Trophy, Award, GraduationCap, Briefcase, Cpu, Sparkles } from 'lucide-react';

export const StatsSection: React.FC = () => {
  const getStatIcon = (label: string) => {
    switch (label) {
      case 'Projects Built': return Code2;
      case 'CGPA': return GraduationCap;
      case 'LeetCode Solved': return Code2;
      case 'HackerRank Java': return Award;
      case 'NPTEL Java': return GraduationCap;
      case 'Certificates': return Trophy;
      case 'Internships': return Briefcase;
      case 'Technologies': return Cpu;
      default: return Sparkles;
    }
  };

  return (
    <section className="py-12 relative bg-[#090d19] border-t border-b border-gray-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-mono font-semibold uppercase tracking-widest text-cyan-400">
            Performance Metrics & Track Record
          </span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
          {STATS_DATA.map((item, idx) => {
            const Icon = getStatIcon(item.label);
            return (
              <div
                key={idx}
                className="glass-panel glass-panel-hover rounded-2xl p-4 border border-white/5 flex flex-col items-center text-center space-y-2 group transition-all"
              >
                <div className="p-2.5 rounded-xl bg-gray-900 border border-gray-800 text-cyan-400 group-hover:border-cyan-500/40 group-hover:scale-110 transition-all">
                  <Icon className="w-5 h-5" />
                </div>
                <div className={`text-2xl sm:text-3xl font-extrabold tracking-tight font-mono ${item.accent}`}>
                  {item.value}
                </div>
                <div>
                  <div className="text-xs font-bold text-white leading-snug">{item.label}</div>
                  <div className="text-[10px] text-gray-400">{item.desc}</div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
