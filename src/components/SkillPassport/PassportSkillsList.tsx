import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Code2,
  Database,
  Cpu,
  Globe,
  Sparkles,
  Terminal,
  Cloud,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Zap,
  ArrowRight,
  ShieldCheck,
  Search,
  Filter,
  Layers,
  Award
} from 'lucide-react';
import { DemonstratedSkill, SkillCategory } from '../../types';

interface PassportSkillsListProps {
  skills: DemonstratedSkill[];
  onSelectSkill: (skill: DemonstratedSkill) => void;
  onTakeChallenge: (skillId: string) => void;
}

export const PassportSkillsList: React.FC<PassportSkillsListProps> = ({
  skills,
  onSelectSkill,
  onTakeChallenge,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedSkillId, setExpandedSkillId] = useState<string | null>(skills[0]?.id || null);

  const categories: { id: string; label: string }[] = [
    { id: 'ALL', label: 'All Demonstrated Skills' },
    { id: 'Programming', label: 'Programming' },
    { id: 'Databases', label: 'Databases & SQL' },
    { id: 'Algorithms', label: 'Algorithms & DSA' },
    { id: 'Web & Cloud', label: 'Web & Cloud' },
    { id: 'Data Science', label: 'Data Science & ML' },
    { id: 'Systems & OS', label: 'Systems & OS' },
  ];

  const getCategoryIcon = (category: SkillCategory) => {
    switch (category) {
      case 'Programming':
        return Code2;
      case 'Databases':
        return Database;
      case 'Algorithms':
        return Cpu;
      case 'Web & Cloud':
        return Globe;
      case 'Data Science':
        return Sparkles;
      case 'Systems & OS':
        return Terminal;
      default:
        return Layers;
    }
  };

  const filteredSkills = skills.filter((skill) => {
    const matchesCategory = selectedCategory === 'ALL' || skill.category === selectedCategory;
    const matchesQuery =
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.levelLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const toggleExpand = (id: string) => {
    setExpandedSkillId(expandedSkillId === id ? null : id);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Filter & Search Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              Demonstrated Skill Matrix
            </h2>
            <p className="text-xs text-slate-400 font-medium">
              Every skill is backed by concrete assessment scores, practice problems, live projects & skill challenges.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search demonstrated skills..."
              className="w-full pl-9 pr-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100 outline-none border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-indigo-600 to-teal-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700/80 border border-slate-200/80 dark:border-slate-700/80'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Skills List Grid */}
      <div className="space-y-4">
        {filteredSkills.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 text-center border border-slate-200 dark:border-slate-800 space-y-3">
            <Layers className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">No skills found matching filter</h3>
            <p className="text-xs text-slate-400">Try selecting "All Demonstrated Skills" or clearing the search query.</p>
          </div>
        ) : (
          filteredSkills.map((skill) => {
            const Icon = getCategoryIcon(skill.category);
            const isExpanded = expandedSkillId === skill.id;

            return (
              <motion.div
                key={skill.id}
                layout
                className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden transition-all hover:border-indigo-400/60"
              >
                {/* Main Skill Summary Bar */}
                <div
                  onClick={() => toggleExpand(skill.id)}
                  className="p-5 sm:p-6 cursor-pointer flex flex-col lg:flex-row lg:items-center justify-between gap-4 select-none hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 dark:bg-indigo-400/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 shadow-xs">
                      <Icon className="w-6 h-6" />
                    </div>

                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                          {skill.name}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">
                          {skill.levelLabel}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-md text-[10px] font-extrabold border ${
                            skill.evidenceStrength === 'Very High'
                              ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20'
                              : skill.evidenceStrength === 'High'
                              ? 'bg-teal-500/10 text-teal-700 dark:text-teal-300 border-teal-500/20'
                              : 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20'
                          }`}
                        >
                          {skill.evidenceStrength} Evidence
                        </span>
                      </div>

                      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                        Category: <span className="font-semibold text-slate-700 dark:text-slate-300">{skill.category}</span> • Last Verified: {skill.lastVerified}
                      </p>
                    </div>
                  </div>

                  {/* Capability Score & Expand Trigger */}
                  <div className="flex items-center justify-between lg:justify-end gap-6 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100 dark:border-slate-800">
                    <div className="text-left lg:text-right space-y-1 min-w-[130px]">
                      <div className="flex items-center lg:justify-end gap-2">
                        <span className="text-xs text-slate-400 font-bold">Demonstrated:</span>
                        <span className="text-lg font-black text-slate-900 dark:text-slate-100">
                          {skill.capabilityScore}%
                        </span>
                      </div>
                      <div className="w-32 bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-teal-500 to-emerald-500"
                          style={{ width: `${skill.capabilityScore}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hidden sm:inline">
                        {isExpanded ? 'Hide Details' : 'View Evidence'}
                      </span>
                      <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500">
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expandable Section: Concrete Proof Items & Next Level Roadmap */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="px-5 pb-6 pt-2 border-t border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/30 space-y-5"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
                        
                        {/* Evidence Checklist */}
                        <div className="space-y-3">
                          <h4 className="text-xs font-extrabold text-slate-900 dark:text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            Demonstrated Through ({skill.evidenceCount} Proofs)
                          </h4>

                          <div className="space-y-2">
                            {skill.evidenceSummary.map((item, idx) => (
                              <div
                                key={idx}
                                className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-start gap-2.5 shadow-xs"
                              >
                                <span className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-xs font-black shrink-0 mt-0.5">
                                  ✓
                                </span>
                                <span className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                                  {item}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Next Level Progression Roadmap */}
                        <div className="space-y-3">
                          <h4 className="text-xs font-extrabold text-slate-900 dark:text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
                            <Zap className="w-4 h-4 text-amber-500" />
                            To Reach Level {skill.level + 1} (Demonstrate Next)
                          </h4>

                          <div className="space-y-2">
                            {skill.nextLevelRequirements.map((req, idx) => (
                              <div
                                key={idx}
                                className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-amber-500/20 dark:border-amber-500/20 flex items-start gap-2.5 shadow-xs"
                              >
                                <span className="w-5 h-5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center text-xs font-black shrink-0 mt-0.5">
                                  {idx + 1}
                                </span>
                                <span className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                                  {req}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>

                      {/* Action Footer Buttons */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200/60 dark:border-slate-700/60">
                        <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                          Platform Verification: <strong className="text-slate-700 dark:text-slate-200">NEC Learn AI Demonstrated Skill</strong>
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onSelectSkill(skill)}
                            className="px-4 py-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-extrabold text-xs border border-slate-200 dark:border-slate-700 transition-colors"
                          >
                            Inspect Full Artifacts
                          </button>
                          <button
                            onClick={() => onTakeChallenge(skill.id)}
                            className="px-4 py-2 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 hover:from-teal-700 hover:to-indigo-700 text-white font-extrabold text-xs flex items-center gap-1.5 shadow-md shadow-teal-500/20 transition-all"
                          >
                            <Zap className="w-3.5 h-3.5" /> ⚡ Prove This Skill
                          </button>
                        </div>
                      </div>

                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            );
          })
        )}
      </div>

    </div>
  );
};
