import React from 'react';
import { CODING_PROFILES } from '../data/portfolioData';
import { Code2, Award, Github, Linkedin, ExternalLink, CheckCircle2, Sparkles, Trophy } from 'lucide-react';

export const CodingProfiles: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return Code2;
      case 'Award': return Award;
      case 'Github': return Github;
      case 'Linkedin': return Linkedin;
      default: return Trophy;
    }
  };

  return (
    <section id="coding-profiles" className="py-20 relative bg-[#0e1422]/60 border-t border-b border-gray-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-semibold tracking-wider uppercase">
            <Code2 className="w-3.5 h-3.5" />
            <span>Problem Solving & Code Footprint</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Coding Profiles
          </h2>
          <p className="text-gray-400 text-base leading-relaxed">
            Direct profile links and verified metrics across competitive programming and developer platforms.
          </p>
        </div>

        {/* Animated Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CODING_PROFILES.map((profile) => {
            const Icon = getIcon(profile.iconName);

            return (
              <div
                key={profile.id}
                className="glass-panel glass-panel-hover rounded-3xl p-6 border border-white/10 flex flex-col justify-between space-y-6 relative group"
              >
                <div className="space-y-4">
                  
                  {/* Card Top Header */}
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-2xl bg-gradient-to-br ${profile.color} text-white shadow-lg group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                      {profile.badgeText}
                    </span>
                  </div>

                  {/* Platform Title & Main Stat */}
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {profile.platform}
                    </h3>
                    <div className="text-lg font-extrabold text-cyan-400 font-mono mt-0.5">
                      {profile.stats}
                    </div>
                  </div>

                  {/* Highlights Bullet List */}
                  <div className="space-y-1.5 pt-2 border-t border-gray-800/80">
                    {profile.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-gray-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                </div>

                {/* Direct Action Button */}
                <div className="pt-2">
                  <a
                    href={profile.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl bg-gray-900 hover:bg-gray-800 border border-cyan-500/30 text-cyan-300 hover:text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-md group-hover:border-cyan-400"
                  >
                    <span>Visit {profile.platform} Profile</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
