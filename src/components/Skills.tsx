import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Code2, Search, Cpu, Wrench, Database, Layers, Brain, CheckCircle } from 'lucide-react';

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = ["All", ...SKILL_CATEGORIES.map(c => c.title)];

  const getCategoryIcon = (title: string) => {
    switch (title) {
      case "Programming Languages": return Code2;
      case "Frontend Development": return Layers;
      case "Backend Development": return Cpu;
      case "Database Systems": return Database;
      case "Developer Tools": return Wrench;
      case "Core CS Concepts": return Brain;
      case "Soft Skills": return CheckCircle;
      default: return Code2;
    }
  };

  const filteredCategories = SKILL_CATEGORIES.map(category => {
    const matchingSkills = category.skills.filter(s =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return {
      ...category,
      skills: matchingSkills
    };
  }).filter(c => {
    if (searchQuery) return c.skills.length > 0;
    if (activeTab === "All") return true;
    return c.title === activeTab;
  });

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-semibold tracking-wider uppercase">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Skills & Technical Stack
          </h2>
          <p className="text-gray-400 text-base leading-relaxed">
            A comprehensive overview of programming languages, full-stack frameworks, databases, developer tools, and core CS concepts.
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  activeTab === cat && !searchQuery
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20'
                    : 'bg-gray-900/80 hover:bg-gray-800 text-gray-300 border border-gray-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search skill (e.g. Java, React)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-gray-900/90 border border-gray-800 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((cat) => {
            const CategoryIcon = getCategoryIcon(cat.title);

            return (
              <div
                key={cat.title}
                className="glass-panel glass-panel-hover rounded-3xl p-6 border border-white/5 space-y-5 flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 border-b border-gray-800 pb-3 mb-4">
                    <div className="p-2.5 rounded-xl bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
                      <CategoryIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white tracking-tight">{cat.title}</h3>
                      <span className="text-[11px] text-gray-400 font-mono">
                        {cat.skills.length} skills listed
                      </span>
                    </div>
                  </div>

                  {/* Skills List with Progress */}
                  <div className="space-y-3.5">
                    {cat.skills.map((skill) => (
                      <div key={skill.name} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className={`font-semibold ${skill.highlight ? 'text-cyan-300' : 'text-gray-200'}`}>
                            {skill.name}
                            {skill.highlight && (
                              <span className="ml-1.5 px-1.5 py-0.5 rounded text-[10px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono">
                                Primary
                              </span>
                            )}
                          </span>
                          <span className="text-gray-400 font-mono text-[11px]">{skill.level}%</span>
                        </div>

                        {/* Progress Bar */}
                        <div className="h-2 w-full bg-gray-900 rounded-full overflow-hidden p-0.5 border border-gray-800">
                          <div
                            className={`h-full rounded-full transition-all duration-1000 ${
                              skill.highlight
                                ? 'bg-gradient-to-r from-cyan-500 to-blue-500'
                                : 'bg-gradient-to-r from-purple-500 to-indigo-500'
                            }`}
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {filteredCategories.length === 0 && (
          <div className="text-center py-12 glass-panel rounded-2xl border border-gray-800">
            <p className="text-gray-400 text-sm">No skills found matching "{searchQuery}". Try searching for Java, React, Spring, or MySQL.</p>
          </div>
        )}

      </div>
    </section>
  );
};
