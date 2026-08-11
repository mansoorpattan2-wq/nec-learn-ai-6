import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  GitCompare,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Zap,
  Target,
  BookOpen,
  Code2,
  Award,
  Layers,
  ChevronRight
} from 'lucide-react';
import { CareerTwinAlignment } from '../../types';

interface PassportGapAnalysisProps {
  careerAlignments: CareerTwinAlignment[];
  selectedCareerId?: string;
  onNavigateToRoadmap: (careerId: string) => void;
  onTakeChallengeForSkill: (skillName: string) => void;
}

export const PassportGapAnalysis: React.FC<PassportGapAnalysisProps> = ({
  careerAlignments,
  selectedCareerId,
  onNavigateToRoadmap,
  onTakeChallengeForSkill,
}) => {
  const [activeCareerId, setActiveCareerId] = useState<string>(
    selectedCareerId || careerAlignments[0]?.id || 'car_data_analyst'
  );

  const activeCareer = careerAlignments.find((c) => c.id === activeCareerId) || careerAlignments[0];

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-black uppercase tracking-wider">
                Precision Gap Diagnostic
              </span>
              <span className="text-xs text-slate-400 font-bold">
                Capability Difference Engine
              </span>
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">
              Career Gap Analysis
            </h2>
            <p className="text-xs text-slate-400 font-medium">
              Understand the exact delta between your demonstrated proofs and targeted industry expectations.
            </p>
          </div>

          {/* Career Selector Dropdown / Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
            {careerAlignments.map((car) => (
              <button
                key={car.id}
                onClick={() => setActiveCareerId(car.id)}
                className={`px-3.5 py-2 rounded-2xl text-xs font-extrabold whitespace-nowrap transition-all border ${
                  activeCareerId === car.id
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {car.role} ({car.alignmentPct}%)
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Side-by-Side: You Already Have vs. You Need to Develop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left 6 Cols: You Already Have */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
                Demonstrated Proof
              </span>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                What You Already Have
              </h3>
            </div>
            <span className="px-2.5 py-1 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-black">
              {activeCareer.skillsYouHave.length} Verified Skills
            </span>
          </div>

          <div className="space-y-3">
            {activeCareer.skillsYouHave.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900/40 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="font-extrabold text-xs text-slate-900 dark:text-slate-100">
                      {item.skill}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                    {item.level}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 font-medium pl-6">
                  {item.evidence}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right 6 Cols: You Need To Develop */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <span className="text-[10px] font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-wider block">
                The Capability Delta
              </span>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                What You Need To Develop
              </h3>
            </div>
            <span className="px-2.5 py-1 rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-black">
              {activeCareer.skillsToDevelop.length} Target Skills
            </span>
          </div>

          <div className="space-y-3">
            {activeCareer.skillsToDevelop.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-amber-50/40 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-500 shrink-0" />
                    <span className="font-extrabold text-xs text-slate-900 dark:text-slate-100">
                      {item.skill}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-300 text-[10px] font-extrabold uppercase">
                    {item.priority} Priority
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 font-medium pl-6 leading-relaxed">
                  {item.reason}
                </p>
                <div className="pl-6 pt-1">
                  <button
                    onClick={() => onTakeChallengeForSkill(item.skill)}
                    className="text-[11px] font-extrabold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
                  >
                    ⚡ Start Practice / Challenge →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Visual Interactive Pathway: Current Capability -> Target Capability */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Target className="w-5 h-5 text-indigo-500" />
              Capability Transformation Pathway for {activeCareer.title}
            </h3>
            <p className="text-xs text-slate-400 font-medium">
              Step-by-step evidence milestones to elevate alignment from {activeCareer.alignmentPct}% to 95%+
            </p>
          </div>

          <button
            onClick={() => onNavigateToRoadmap(activeCareer.id)}
            className="px-4 py-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700 text-white font-extrabold text-xs shadow-md shadow-indigo-500/20 flex items-center gap-1.5 shrink-0"
          >
            <Sparkles className="w-4 h-4" /> Open Full AI Roadmap
          </button>
        </div>

        {/* Milestone Steps Flow */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {activeCareer.pathwaySteps.map((step, idx) => {
            const isCompleted = step.status === 'completed';
            const isInProgress = step.status === 'in-progress';

            return (
              <div
                key={idx}
                className={`p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-2 ${
                  isCompleted
                    ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800'
                    : isInProgress
                    ? 'bg-indigo-50/60 dark:bg-indigo-950/30 border-indigo-400 dark:border-indigo-700 shadow-xs'
                    : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 opacity-70'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                      Step {step.stepNumber}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase ${
                        isCompleted
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                          : isInProgress
                          ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                      }`}
                    >
                      {step.status}
                    </span>
                  </div>

                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-slate-100 leading-snug">
                    {step.title}
                  </h4>
                </div>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium line-clamp-2">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
