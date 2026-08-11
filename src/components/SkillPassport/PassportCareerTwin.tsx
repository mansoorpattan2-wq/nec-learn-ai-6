import React from 'react';
import { motion } from 'motion/react';
import {
  Compass,
  Briefcase,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  MapPin,
  IndianRupee,
  Layers,
  Zap
} from 'lucide-react';
import { CareerTwinAlignment } from '../../types';

interface PassportCareerTwinProps {
  careerAlignments: CareerTwinAlignment[];
  onSelectCareerGap: (careerId: string) => void;
  onGenerateRoadmap: (careerId: string) => void;
}

export const PassportCareerTwin: React.FC<PassportCareerTwinProps> = ({
  careerAlignments,
  onSelectCareerGap,
  onGenerateRoadmap,
}) => {
  return (
    <div className="space-y-6">
      
      {/* Hero Header Banner */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-950 rounded-3xl p-6 sm:p-8 text-white border border-indigo-800/40 shadow-xl space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-extrabold border border-indigo-400/30 flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-indigo-400" /> AI Career Twin Engine
          </span>
          <span className="px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold border border-teal-400/30">
            Evidence-Based Capability Matching
          </span>
        </div>

        <div className="space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            See Where Your Demonstrated Skills Can Take You
          </h2>
          <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
            Your Career Twin dynamically matches your verified skills, projects, and coursework against real-world engineering roles to reveal career alignment.
          </p>
        </div>

        {/* Ethical / Scope Disclaimer */}
        <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-300 flex items-start gap-2.5 backdrop-blur-sm">
          <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
          <span className="leading-relaxed">
            <strong>Platform Principle:</strong> We do not claim <em>"You will get this job."</em> Instead: <em>"Your current demonstrated capabilities align with this pathway."</em> The goal is to illuminate clear, actionable steps for growth.
          </span>
        </div>
      </div>

      {/* Career Alignments Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {careerAlignments.map((career) => {
          const isTopMatch = career.alignmentPct >= 80;

          return (
            <motion.div
              key={career.id}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-5 hover:border-indigo-400/50 transition-all"
            >
              <div className="space-y-4">
                
                {/* Career Title & Match Percentage */}
                <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-md text-[10px] font-extrabold border ${
                          career.matchTier === 'Strong Alignment'
                            ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20'
                            : career.matchTier === 'Moderate Alignment'
                            ? 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/20'
                            : 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20'
                        }`}
                      >
                        {career.matchTier}
                      </span>
                      {isTopMatch && (
                        <span className="px-2 py-0.5 rounded-md bg-teal-500/10 text-teal-600 dark:text-teal-400 text-[10px] font-black">
                          ★ Top Match
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                      {career.title}
                    </h3>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400">
                      {career.alignmentPct}%
                    </div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                      Alignment
                    </span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${career.alignmentPct}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className={`h-full rounded-full ${
                      isTopMatch
                        ? 'bg-gradient-to-r from-teal-500 to-indigo-600'
                        : 'bg-gradient-to-r from-indigo-500 to-purple-500'
                    }`}
                  />
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                  {career.description}
                </p>

                {/* Verified Skills You Have */}
                <div className="space-y-2">
                  <h4 className="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Demonstrated Capabilities You Have ({career.skillsYouHave.length})
                  </h4>

                  <div className="space-y-1.5">
                    {career.skillsYouHave.slice(0, 3).map((item, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-900/30 flex items-center justify-between text-xs"
                      >
                        <span className="font-bold text-slate-800 dark:text-slate-200">{item.skill}</span>
                        <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">{item.level}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills To Develop (The Bridge) */}
                <div className="space-y-2">
                  <h4 className="text-[11px] font-extrabold text-amber-700 dark:text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" />
                    Skills To Develop To Bridge The Gap ({career.skillsToDevelop.length})
                  </h4>

                  <div className="space-y-1.5">
                    {career.skillsToDevelop.slice(0, 2).map((item, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/30 text-xs space-y-0.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-800 dark:text-slate-200">{item.skill}</span>
                          <span className="text-[10px] font-extrabold text-amber-600 dark:text-amber-400 uppercase">
                            {item.priority} Priority
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                          {item.reason}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Salary & Demand Metrics */}
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex flex-wrap items-center justify-between gap-2 text-xs">
                  {career.salaryInsight && (
                    <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                      <IndianRupee className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                      {career.salaryInsight}
                    </span>
                  )}
                  {career.industryDemand && (
                    <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-indigo-400" /> {career.industryDemand}
                    </span>
                  )}
                </div>

              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => onSelectCareerGap(career.id)}
                  className="w-full sm:w-1/2 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 hover:text-indigo-600 font-extrabold text-xs transition-colors"
                >
                  View Gap Analysis
                </button>
                <button
                  onClick={() => onGenerateRoadmap(career.id)}
                  className="w-full sm:w-1/2 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700 text-white font-extrabold text-xs shadow-md shadow-indigo-500/20 flex items-center justify-center gap-1.5 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Generate Roadmap
                </button>
              </div>

            </motion.div>
          );
        })}
      </div>

    </div>
  );
};
