import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  CheckCircle2,
  Clock,
  ArrowRight,
  BookOpen,
  Zap,
  Code2,
  Award,
  RotateCcw,
  Target,
  Layers,
  FileCheck2,
  Compass
} from 'lucide-react';
import { GrowthRoadmap, GrowthRoadmapStep } from '../../types';

interface PassportGrowthRoadmapProps {
  roadmaps: Record<string, GrowthRoadmap>;
  activeCareerId: string;
  onNavigateAction: (actionUrlOrTab: string) => void;
  onUpdateStepStatus: (careerId: string, stepId: string, isCompleted: boolean) => void;
}

export const PassportGrowthRoadmap: React.FC<PassportGrowthRoadmapProps> = ({
  roadmaps,
  activeCareerId,
  onNavigateAction,
  onUpdateStepStatus,
}) => {
  const [selectedRoleKey, setSelectedRoleKey] = useState<string>(activeCareerId || 'car_data_analyst');
  const [isGeneratingAI, setIsGeneratingAI] = useState<boolean>(false);
  const [aiCustomPrompt, setAiCustomPrompt] = useState<string>('');
  const [roadmapData, setRoadmapData] = useState<Record<string, GrowthRoadmap>>(roadmaps);

  const currentRoadmap = roadmapData[selectedRoleKey] || roadmaps['car_data_analyst'] || Object.values(roadmaps)[0];

  const handleToggleStep = (stepId: string) => {
    const step = currentRoadmap.steps.find((s) => s.id === stepId);
    if (!step) return;
    const newStatus = !step.isCompleted;

    const updatedSteps = currentRoadmap.steps.map((s) =>
      s.id === stepId ? { ...s, isCompleted: newStatus } : s
    );

    setRoadmapData({
      ...roadmapData,
      [selectedRoleKey]: {
        ...currentRoadmap,
        steps: updatedSteps,
      },
    });

    onUpdateStepStatus(selectedRoleKey, stepId, newStatus);
  };

  const handleGenerateAiRoadmap = async () => {
    setIsGeneratingAI(true);
    try {
      const response = await fetch('/api/ai/growth-roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetRole: currentRoadmap.targetRole,
          currentCapabilityPct: currentRoadmap.currentCapabilityPct,
          customFocus: aiCustomPrompt,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.roadmap) {
          setRoadmapData({
            ...roadmapData,
            [selectedRoleKey]: data.roadmap,
          });
        }
      }
    } catch (err) {
      console.error('Error synthesizing AI roadmap:', err);
    } finally {
      setIsGeneratingAI(false);
      setAiCustomPrompt('');
    }
  };

  const completedStepsCount = currentRoadmap.steps.filter((s) => s.isCompleted).length;
  const progressPct = Math.round((completedStepsCount / currentRoadmap.steps.length) * 100);

  const getCategoryBadge = (cat: GrowthRoadmapStep['category']) => {
    switch (cat) {
      case 'Foundation':
        return { color: 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20', icon: BookOpen };
      case 'Practice':
        return { color: 'bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/20', icon: Layers };
      case 'Challenge':
        return { color: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20', icon: Zap };
      case 'Project':
        return { color: 'bg-teal-500/10 text-teal-700 dark:text-teal-300 border-teal-500/20', icon: Code2 };
      case 'Verification':
        return { color: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20', icon: Award };
      default:
        return { color: 'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/20', icon: Target };
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-teal-950 rounded-3xl p-6 sm:p-8 text-white border border-indigo-800/40 shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-extrabold border border-teal-400/30 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-teal-400" /> Evidence-Driven Growth Roadmap
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-xs font-bold text-slate-300">
              {currentRoadmap.targetTimelineWeeks}-Week Action Plan
            </span>
          </div>

          <div className="text-right">
            <span className="text-xs text-slate-300 font-medium">Projected Capability</span>
            <div className="text-lg font-black text-teal-300">{currentRoadmap.projectedCapabilityPct}% Alignment</div>
          </div>
        </div>

        <div className="space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Target: {currentRoadmap.targetRole}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            {currentRoadmap.summary}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5 pt-2 border-t border-white/15">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-slate-300">Milestone Progress: {completedStepsCount} of {currentRoadmap.steps.length} Steps Completed</span>
            <span className="text-teal-300 font-extrabold">{progressPct}%</span>
          </div>
          <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              className="h-full rounded-full bg-gradient-to-r from-teal-400 to-indigo-400"
            />
          </div>
        </div>
      </div>

      {/* AI Roadmap Generator & Role Switcher */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
            <button
              onClick={() => setSelectedRoleKey('car_data_analyst')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all border ${
                selectedRoleKey === 'car_data_analyst'
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
            >
              Data Analyst Pathway
            </button>
            <button
              onClick={() => setSelectedRoleKey('car_sde')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all border ${
                selectedRoleKey === 'car_sde'
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
            >
              SDE Full-Stack Pathway
            </button>
          </div>

          {/* AI Customization Prompt */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <input
              type="text"
              placeholder="e.g. Focus on Python & Redis caching..."
              value={aiCustomPrompt}
              onChange={(e) => setAiCustomPrompt(e.target.value)}
              className="w-full md:w-64 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-medium outline-none border border-slate-200 dark:border-slate-700"
            />
            <button
              disabled={isGeneratingAI}
              onClick={handleGenerateAiRoadmap}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 hover:from-teal-700 hover:to-indigo-700 text-white font-extrabold text-xs flex items-center gap-1.5 shrink-0 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {isGeneratingAI ? 'Synthesizing...' : 'AI Refine'}
            </button>
          </div>
        </div>
      </div>

      {/* Step-by-Step Action Roadmap Cards */}
      <div className="space-y-3">
        {currentRoadmap.steps.map((step) => {
          const badge = getCategoryBadge(step.category);
          const Icon = badge.icon;

          return (
            <motion.div
              key={step.id}
              layout
              className={`p-5 rounded-3xl border transition-all ${
                step.isCompleted
                  ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-300/80 dark:border-emerald-800/60 shadow-xs'
                  : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-indigo-400/50'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  {/* Step Completion Toggle Checkbox */}
                  <button
                    onClick={() => handleToggleStep(step.id)}
                    className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black shrink-0 mt-0.5 transition-all border ${
                      step.isCompleted
                        ? 'bg-emerald-500 text-white border-emerald-500 shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-400 border-slate-300 dark:border-slate-700 hover:border-indigo-500'
                    }`}
                  >
                    {step.isCompleted ? '✓' : step.stepNumber}
                  </button>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-extrabold border flex items-center gap-1 ${badge.color}`}>
                        <Icon className="w-3 h-3" />
                        {step.category}
                      </span>
                      <h3 className={`text-sm font-extrabold ${step.isCompleted ? 'line-through text-slate-500 dark:text-slate-400' : 'text-slate-900 dark:text-slate-100'}`}>
                        {step.title}
                      </h3>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                      {step.description}
                    </p>

                    {step.evidenceEarned && (
                      <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1 pt-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Proof Recorded: {step.evidenceEarned}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Action Button & Estimated Time */}
                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800">
                  <span className="text-[11px] text-slate-400 font-bold flex items-center gap-1">
                    <Clock className="w-3 h-3" /> ~{step.estimatedHours} hrs
                  </span>

                  {step.actionUrlOrTab && (
                    <button
                      onClick={() => onNavigateAction(step.actionUrlOrTab!)}
                      className="px-3.5 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 text-indigo-700 dark:text-indigo-300 font-extrabold text-xs flex items-center gap-1 border border-indigo-200 dark:border-indigo-900 transition-colors"
                    >
                      {step.actionLabel || 'Action'} <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

    </div>
  );
};
