import React from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Sparkles,
  ShieldCheck,
  Zap,
  TrendingUp,
  ArrowRight,
  Code2,
  Database,
  Cpu,
  Globe,
  Briefcase,
  CheckCircle2,
  Flame,
  Target,
  Compass,
  FileCheck2
} from 'lucide-react';
import { AcademicVsCapabilityProfile, DemonstratedSkill, PassportEvidence } from '../../types';

interface PassportOverviewProps {
  profile: AcademicVsCapabilityProfile;
  skills: DemonstratedSkill[];
  evidence: PassportEvidence[];
  onNavigateTab: (tab: string) => void;
  onSelectSkill: (skill: DemonstratedSkill) => void;
}

export const PassportOverview: React.FC<PassportOverviewProps> = ({
  profile,
  skills,
  evidence,
  onNavigateTab,
  onSelectSkill,
}) => {
  const capabilityMetrics = [
    { label: 'Academic Mastery', value: profile.capability.academicMastery, icon: Award, color: 'text-indigo-600 dark:text-indigo-400', barColor: 'from-indigo-500 to-indigo-600', note: 'Based on syllabus units & mid-term exam assessments' },
    { label: 'Technical Skills', value: profile.capability.technicalSkills, icon: Code2, color: 'text-teal-600 dark:text-teal-400', barColor: 'from-teal-500 to-teal-600', note: 'Demonstrated in Python, SQL, OS, and Frontend development' },
    { label: 'Problem Solving', value: profile.capability.problemSolving, icon: Cpu, color: 'text-amber-600 dark:text-amber-400', barColor: 'from-amber-500 to-amber-600', note: '74 algorithm challenges & verified O(1) cache logic' },
    { label: 'Project Capability', value: profile.capability.projectCapability, icon: Globe, color: 'text-blue-600 dark:text-blue-400', barColor: 'from-blue-500 to-blue-600', note: 'Live deployed Innovation Portal & Lab Manager' },
    { label: 'Innovation & Design', value: profile.capability.innovation, icon: Sparkles, color: 'text-purple-600 dark:text-purple-400', barColor: 'from-purple-500 to-purple-600', note: 'NEC Internal Hackathon project recognition' },
    { label: 'Industry Readiness', value: profile.capability.industryReadiness, icon: Briefcase, color: 'text-emerald-600 dark:text-emerald-400', barColor: 'from-emerald-500 to-emerald-600', note: 'Alignment with tier-1 MNC & startup hiring benchmarks' },
  ];

  return (
    <div className="space-y-6">
      
      {/* Hero Headline & Philosophy Banner */}
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 sm:p-8 text-white shadow-2xl shadow-indigo-950/25 border border-indigo-800/40">
        <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/3 -top-12 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-extrabold border border-teal-400/30 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-300" /> NEC Demonstrated Skill Passport
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 text-slate-200 text-xs font-bold border border-white/15">
              Autonomous R23 Evidence Engine
            </span>
          </div>

          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              From Marks to Mastery. <span className="bg-gradient-to-r from-teal-300 via-cyan-200 to-amber-200 bg-clip-text text-transparent">From Learning to Proof.</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed font-medium">
              "Your CGPA tells part of your story. Your Skill Passport shows what you can prove."
            </p>
          </div>

          {/* Quick Evidence Highlight Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-white/15">
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="text-xl sm:text-2xl font-black text-teal-300">{profile.totalVerifiedEvidence}</div>
              <div className="text-[11px] text-slate-300 font-bold uppercase tracking-wider mt-0.5">Verified Proofs</div>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="text-xl sm:text-2xl font-black text-indigo-300">{profile.demonstratedSkillsCount}</div>
              <div className="text-[11px] text-slate-300 font-bold uppercase tracking-wider mt-0.5">Demonstrated Skills</div>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="text-xl sm:text-2xl font-black text-amber-300">{profile.challengesCompletedCount}</div>
              <div className="text-[11px] text-slate-300 font-bold uppercase tracking-wider mt-0.5">Challenges Passed</div>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="text-xl sm:text-2xl font-black text-emerald-300">84%</div>
              <div className="text-[11px] text-slate-300 font-bold uppercase tracking-wider mt-0.5">Top Career Alignment</div>
            </div>
          </div>
        </div>
      </div>

      {/* Dual Dimension Comparison: Academic Profile vs. Demonstrated Capability Profile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Card: Academic Record (Traditional Metric) */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Dimension 1</span>
                <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">Academic Profile</h2>
              </div>
              <span className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                Institutional
              </span>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Official university transcripts, coursework completion & semester metrics.
            </p>

            <div className="space-y-3 pt-2">
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Cumulative GPA (CGPA)</span>
                <span className="text-lg font-black text-indigo-600 dark:text-indigo-400">{profile.academic.cgpa} / 10.0</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Current Semester SGPA</span>
                <span className="text-sm font-extrabold text-slate-800 dark:text-slate-200">{profile.academic.sgpaCurrent} / 10.0</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Overall Attendance</span>
                <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">{profile.academic.attendancePct}% (Safe)</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Credits Earned</span>
                <span className="text-sm font-extrabold text-slate-800 dark:text-slate-200">{profile.academic.creditsEarned} / {profile.academic.totalCredits}</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Active Backlogs</span>
                <span className="text-sm font-extrabold text-teal-600 dark:text-teal-400">{profile.academic.backlogs} (All Clear)</span>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-900/60 text-[11px] text-indigo-700 dark:text-indigo-300 font-medium">
            💡 Objective is not to replace CGPA, but to prove what you can actually build & demonstrate.
          </div>
        </div>

        {/* Right Card: Demonstrated Capability Profile (The Next-Level Innovation) */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <span className="text-[10px] font-extrabold text-teal-600 dark:text-teal-400 uppercase tracking-wider block">Dimension 2</span>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                Demonstrated Capability Profile
                <span className="px-2 py-0.5 rounded-md bg-teal-500/10 text-teal-600 dark:text-teal-400 text-[10px] font-extrabold">
                  Evidence-Weighted
                </span>
              </h2>
            </div>
            <span className="text-xs text-slate-400 font-semibold">
              NEC Learn AI Capability Engine
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {capabilityMetrics.map((metric) => {
              const Icon = metric.icon;
              return (
                <div
                  key={metric.label}
                  className="p-4 rounded-2xl bg-slate-50/80 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-2 hover:border-indigo-500/40 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-xl bg-white dark:bg-slate-700 shadow-xs">
                        <Icon className={`w-4 h-4 ${metric.color}`} />
                      </div>
                      <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200">{metric.label}</span>
                    </div>
                    <span className="text-sm font-black text-slate-900 dark:text-slate-100">{metric.value}%</span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${metric.value}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className={`h-full rounded-full bg-gradient-to-r ${metric.barColor}`}
                    />
                  </div>

                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium line-clamp-1">
                    {metric.note}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Calculated from 24 verified assessments, live challenges, code executions & faculty evaluations.
            </span>
            <button
              onClick={() => onNavigateTab('skills')}
              className="px-4 py-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700 text-white font-extrabold text-xs flex items-center gap-1.5 shadow-md shadow-indigo-500/20 transition-all shrink-0"
            >
              Explore My Demonstrated Skills <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Grid: Demonstrated Skills Highlights & Recent Evidence Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left 7 Cols: Top Demonstrated Skills */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                Top Demonstrated Skills
              </h2>
              <p className="text-xs text-slate-400 font-medium">
                Click any skill to inspect verification artifacts and next level roadmap
              </p>
            </div>
            <button
              onClick={() => onNavigateTab('skills')}
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              View All ({skills.length}) →
            </button>
          </div>

          <div className="space-y-3">
            {skills.slice(0, 4).map((skill) => (
              <div
                key={skill.id}
                onClick={() => onSelectSkill(skill)}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-indigo-50/50 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 hover:border-indigo-400 transition-all cursor-pointer group"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-extrabold text-sm text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {skill.name}
                      </h4>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-indigo-500/10 text-indigo-700 dark:text-indigo-300">
                        {skill.levelLabel}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                      {skill.evidenceSummary[0]}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-sm font-black text-slate-900 dark:text-slate-100">
                      {skill.capabilityScore}%
                    </div>
                    <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                      {skill.evidenceCount} Proofs
                    </span>
                  </div>
                </div>

                {/* Progress Mini Bar */}
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden mt-3">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-teal-500"
                    style={{ width: `${skill.capabilityScore}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-gradient-to-r from-teal-500/10 to-indigo-500/10 border border-teal-500/20 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              <h4 className="font-extrabold text-xs text-slate-900 dark:text-slate-100">
                Want to prove your skills with verifiable evidence?
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                Take practical coding and database challenges evaluated in real-time by AI.
              </p>
            </div>
            <button
              onClick={() => onNavigateTab('challenges')}
              className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs shadow-md shadow-teal-500/20 shrink-0 flex items-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5" /> ⚡ Prove Your Skill
            </button>
          </div>
        </div>

        {/* Right 5 Cols: Living Evidence Journey */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                Recent Evidence Proofs
              </h2>
              <p className="text-xs text-slate-400 font-medium">
                Your living chronological skill growth
              </p>
            </div>
            <button
              onClick={() => onNavigateTab('evidence')}
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Timeline →
            </button>
          </div>

          <div className="space-y-3">
            {evidence.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 flex items-center gap-1 border border-emerald-500/20">
                    <CheckCircle2 className="w-3 h-3" /> {item.verificationStatus}
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold">{item.date}</span>
                </div>

                <h4 className="font-extrabold text-xs text-slate-900 dark:text-slate-100 leading-snug">
                  {item.title}
                </h4>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                  {item.details}
                </p>

                <div className="pt-1 flex items-center justify-between text-[10px] text-slate-400 font-medium">
                  <span>Verifier: <span className="font-semibold text-slate-600 dark:text-slate-300">{item.verifier}</span></span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">{item.scoreOrMetric}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-1">
            <button
              onClick={() => onNavigateTab('career_twin')}
              className="w-full py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-slate-700/80 text-slate-700 dark:text-slate-200 hover:text-indigo-600 font-extrabold text-xs flex items-center justify-center gap-2 border border-slate-200 dark:border-slate-700 transition-colors"
            >
              <Compass className="w-4 h-4 text-indigo-500" /> View AI Career Twin Alignment →
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
