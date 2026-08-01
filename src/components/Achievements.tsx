import React from 'react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { Trophy, Award, Code2, Briefcase, Sparkles, CheckCircle2, GraduationCap } from 'lucide-react';

export const Achievements: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Briefcase': return Briefcase;
      case 'Code2': return Code2;
      case 'Sparkles': return Sparkles;
      case 'GraduationCap': return GraduationCap;
      case 'CheckCircle2': return CheckCircle2;
      default: return Award;
    }
  };

  return (
    <section id="achievements" className="py-20 relative bg-[#0b0f19]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-semibold tracking-wider uppercase">
            <Trophy className="w-3.5 h-3.5" />
            <span>Highlights & Key Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Key Achievements
          </h2>
          <p className="text-gray-400 text-base leading-relaxed">
            Major achievements demonstrating technical excellence, problem-solving proficiency, and software engineering capabilities.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS.map((item) => {
            const IconComponent = getIcon(item.iconName);

            return (
              <div
                key={item.id}
                className="glass-panel glass-panel-hover rounded-3xl p-6 border border-white/5 space-y-4 flex flex-col justify-between hover:border-cyan-500/30 transition-all group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-2xl bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-purple-950/90 border border-purple-500/40 text-purple-300">
                      {item.tag}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-300 leading-relaxed mt-2">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-800/80 flex items-center gap-1.5 text-[11px] text-cyan-400 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Verified Software Engineering Milestone</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
