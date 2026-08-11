import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  Award,
  Sparkles,
  Zap,
  TrendingUp,
  Clock,
  Compass,
  Briefcase,
  Share2,
  Download,
  QrCode,
  CheckCircle2,
  Layers,
  ArrowRight,
  UserCheck,
  BookOpen,
  Filter,
  RefreshCw,
  ExternalLink
} from 'lucide-react';
import {
  DemonstratedSkill,
  PassportEvidence,
  CareerTwinAlignment,
  SkillChallenge,
  AcademicVsCapabilityProfile,
  GrowthRoadmap
} from '../../types';
import {
  mockAcademicVsCapability,
  mockDemonstratedSkills,
  mockPassportEvidence,
  mockCareerTwinAlignments,
  mockSkillChallenges,
  mockGrowthRoadmaps
} from '../../data/skillPassportData';

import { PassportOverview } from './PassportOverview';
import { PassportSkillsList } from './PassportSkillsList';
import { PassportEvidenceTimeline } from './PassportEvidenceTimeline';
import { PassportSkillChallenges } from './PassportSkillChallenges';
import { PassportCareerTwin } from './PassportCareerTwin';
import { PassportGapAnalysis } from './PassportGapAnalysis';
import { PassportGrowthRoadmap } from './PassportGrowthRoadmap';
import { PassportDiscoverPotential } from './PassportDiscoverPotential';
import { PassportSkillDetailModal } from './PassportSkillDetailModal';

interface SkillPassportHubProps {
  onEarnXp?: (xp: number, coins: number) => void;
  onAskAiTutor?: (prompt: string) => void;
}

export const SkillPassportHub: React.FC<SkillPassportHubProps> = ({
  onEarnXp,
  onAskAiTutor,
}) => {
  // Navigation tab state
  const [activeSubTab, setActiveSubTab] = useState<
    'overview' | 'skills' | 'timeline' | 'challenges' | 'career_twin' | 'gap_analysis' | 'growth_roadmap' | 'discover'
  >('overview');

  // Dynamic state for skills, evidence & career targets
  const [skills, setSkills] = useState<DemonstratedSkill[]>(mockDemonstratedSkills);
  const [evidenceList, setEvidenceList] = useState<PassportEvidence[]>(mockPassportEvidence);
  const [challenges, setChallenges] = useState<SkillChallenge[]>(mockSkillChallenges);
  const [careerAlignments, setCareerAlignments] = useState<CareerTwinAlignment[]>(mockCareerTwinAlignments);
  const [growthRoadmaps, setGrowthRoadmaps] = useState<Record<string, GrowthRoadmap>>(mockGrowthRoadmaps);
  const [academicProfile, setAcademicProfile] = useState<AcademicVsCapabilityProfile>(mockAcademicVsCapability);
  const [selectedCareerId, setSelectedCareerId] = useState<string>('car_data_analyst');
  const [selectedChallengeSkillId, setSelectedChallengeSkillId] = useState<string | undefined>(undefined);

  // Selected skill for drilldown modal
  const [selectedSkill, setSelectedSkill] = useState<DemonstratedSkill | null>(null);

  // Share / Export Modal state
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Handler when user completes a skill challenge
  const handleCompleteChallenge = (challengeId: string, earnedEvidence: PassportEvidence, points: number) => {
    // 1. Mark challenge as completed
    setChallenges((prev) =>
      prev.map((c) =>
        c.id === challengeId ? { ...c, isCompleted: true, earnedEvidenceId: earnedEvidence.id } : c
      )
    );

    // 2. Add verified evidence artifact
    setEvidenceList((prev) => [earnedEvidence, ...prev]);

    // 3. Level up or boost skill capability
    setSkills((prev) =>
      prev.map((s) => {
        if (s.id === earnedEvidence.skillId || s.name === earnedEvidence.skillName) {
          const newScore = Math.min(99, s.capabilityScore + 5);
          const newLevel = newScore >= 85 ? Math.min(5, s.level + 1) : s.level;
          const levelLabels: Record<number, string> = {
            1: 'Level 1: Novice',
            2: 'Level 2: Intermediate',
            3: 'Level 3: Competent Practitioner',
            4: 'Level 4: Advanced Specialist',
            5: 'Level 5: Master Architect',
          };
          return {
            ...s,
            capabilityScore: newScore,
            level: newLevel,
            levelLabel: levelLabels[newLevel] || s.levelLabel,
            evidenceCount: s.evidenceCount + 1,
            lastVerified: 'Just Now',
            evidenceSummary: [earnedEvidence.title, ...s.evidenceSummary],
          };
        }
        return s;
      })
    );

    // 4. Award XP & Coins
    if (onEarnXp) {
      onEarnXp(points || 150, 50);
    }
  };

  // Jump from modal or gap analysis to specific challenge
  const handleTakeChallengeForSkill = (skillId: string) => {
    setSelectedChallengeSkillId(skillId);
    setActiveSubTab('challenges');
  };

  const handleAddEvidence = (newEvidence: Omit<PassportEvidence, 'id'>) => {
    const fullEvidence: PassportEvidence = {
      id: `ev_${Date.now()}`,
      ...newEvidence,
    };
    setEvidenceList((prev) => [fullEvidence, ...prev]);
  };

  const tabs = [
    { id: 'overview', label: 'Passport Overview', icon: ShieldCheck, badge: 'Verified' },
    { id: 'skills', label: 'Demonstrated Skills', icon: Award, count: skills.length },
    { id: 'timeline', label: 'Living Evidence Ledger', icon: Clock, count: evidenceList.length },
    { id: 'challenges', label: '⚡ Prove Your Skill', icon: Zap, badge: 'AI Proctored' },
    { id: 'career_twin', label: 'Dynamic Career Twin', icon: Briefcase, badge: 'SDE / AI' },
    { id: 'gap_analysis', label: 'Skill Gap Analysis', icon: TrendingUp, count: 2 },
    { id: 'growth_roadmap', label: 'AI Growth Roadmap', icon: Layers, badge: 'Personalized' },
    { id: 'discover', label: 'Discover Potential', icon: Compass, badge: 'Simulator' },
  ];

  return (
    <div className="space-y-6">
      
      {/* Skill Passport Header Strip */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white border border-indigo-500/20 shadow-2xl relative overflow-hidden">
        
        {/* Background decorative lights */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-black tracking-wide border border-teal-400/30 flex items-center gap-1.5 shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
                VERIFIED SKILL PASSPORT • 2026 EDITION
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-400/30">
                Roll: 23JR1A0501 • CSE Dept
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              Narasaraopeta Digital Skill Passport
            </h1>
            
            <p className="text-sm text-slate-300 font-medium leading-relaxed">
              A cryptographically verifiable, evidence-backed capability credential. Replaces static resumes with dynamic proof of mastery across algorithms, system architecture, database optimization, and applied AI.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setIsShareModalOpen(true)}
              className="px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-xs font-extrabold border border-white/20 flex items-center gap-2 transition-all shadow-md backdrop-blur-md"
            >
              <Share2 className="w-4 h-4 text-indigo-300" />
              Share Passport
            </button>

            <button
              onClick={() => {
                alert("Generating official Verified PDF Skill Transcript...");
              }}
              className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-400 hover:to-indigo-500 text-white text-xs font-extrabold flex items-center gap-2 transition-all shadow-lg shadow-teal-500/20"
            >
              <Download className="w-4 h-4" />
              Download Transcript
            </button>
          </div>
        </div>

        {/* Quick Credentials Badge Row */}
        <div className="mt-6 pt-6 border-t border-indigo-900/60 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-3.5 border border-white/10">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total Demonstrated Skills</span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-xl font-black text-white">{skills.length}</span>
              <span className="text-xs text-teal-400 font-bold">100% Verified</span>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-3.5 border border-white/10">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Average Capability Index</span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-xl font-black text-indigo-300">
                {Math.round(skills.reduce((acc, s) => acc + s.capabilityScore, 0) / (skills.length || 1))}%
              </span>
              <span className="text-xs text-indigo-400 font-bold">Top 5% Cohort</span>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-3.5 border border-white/10">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Verified Proof Artifacts</span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-xl font-black text-teal-300">{evidenceList.length}</span>
              <span className="text-xs text-teal-400 font-bold">Ledger Logs</span>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-3.5 border border-white/10">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Target Role Readiness</span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-xl font-black text-amber-300">84%</span>
              <span className="text-xs text-amber-400 font-bold">Data / SDE Ready</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-Navigation Navigation Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-2 border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-x-auto custom-scrollbar">
        <div className="flex items-center gap-1.5 min-w-max">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id as any)}
                className={`relative px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="passportSubTab"
                    className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-indigo-500 to-teal-600 rounded-xl shadow-sm"
                    transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
                  {tab.label}
                </span>

                {tab.badge && (
                  <span
                    className={`relative z-10 px-1.5 py-0.5 rounded-md text-[9px] font-extrabold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}

                {tab.count !== undefined && (
                  <span
                    className={`relative z-10 px-1.5 py-0.5 rounded-md text-[10px] font-extrabold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sub-View Content */}
      <div className="transition-all">
        {activeSubTab === 'overview' && (
          <PassportOverview
            profile={academicProfile}
            skills={skills}
            evidence={evidenceList}
            onSelectSkill={(skill) => setSelectedSkill(skill)}
            onNavigateTab={(tab) => setActiveSubTab(tab as any)}
          />
        )}

        {activeSubTab === 'skills' && (
          <PassportSkillsList
            skills={skills}
            onSelectSkill={(skill) => setSelectedSkill(skill)}
            onTakeChallenge={(skillId) => handleTakeChallengeForSkill(skillId)}
          />
        )}

        {activeSubTab === 'timeline' && (
          <PassportEvidenceTimeline
            evidenceList={evidenceList}
            onAddEvidence={handleAddEvidence}
          />
        )}

        {activeSubTab === 'challenges' && (
          <PassportSkillChallenges
            challenges={challenges}
            targetSkillId={selectedChallengeSkillId}
            onCompleteChallenge={handleCompleteChallenge}
          />
        )}

        {activeSubTab === 'career_twin' && (
          <PassportCareerTwin
            careerAlignments={careerAlignments}
            onSelectCareerGap={(careerId) => {
              setSelectedCareerId(careerId);
              setActiveSubTab('gap_analysis');
            }}
            onGenerateRoadmap={(careerId) => {
              setSelectedCareerId(careerId);
              setActiveSubTab('growth_roadmap');
            }}
          />
        )}

        {activeSubTab === 'gap_analysis' && (
          <PassportGapAnalysis
            careerAlignments={careerAlignments}
            selectedCareerId={selectedCareerId}
            onNavigateToRoadmap={(careerId) => {
              setSelectedCareerId(careerId);
              setActiveSubTab('growth_roadmap');
            }}
            onTakeChallengeForSkill={(skillName) => {
              const matched = challenges.find(
                (c) =>
                  c.skillName.toLowerCase().includes(skillName.toLowerCase()) ||
                  c.skillsTested.some((st) => st.toLowerCase().includes(skillName.toLowerCase()))
              );
              if (matched) setSelectedChallengeSkillId(matched.skillId);
              setActiveSubTab('challenges');
            }}
          />
        )}

        {activeSubTab === 'growth_roadmap' && (
          <PassportGrowthRoadmap
            roadmaps={growthRoadmaps}
            activeCareerId={selectedCareerId}
            onNavigateAction={(actionUrlOrTab) => {
              if (actionUrlOrTab === 'challenges') {
                setActiveSubTab('challenges');
              } else if (actionUrlOrTab === 'evidence' || actionUrlOrTab === 'timeline') {
                setActiveSubTab('timeline');
              } else if (actionUrlOrTab === 'overview') {
                setActiveSubTab('overview');
              } else if (onAskAiTutor && actionUrlOrTab === 'tutor') {
                onAskAiTutor('Help me study statistical inference and hypothesis testing for Data Analytics.');
              }
            }}
            onUpdateStepStatus={(careerId, stepId, isCompleted) => {
              setGrowthRoadmaps((prev) => {
                const rdm = prev[careerId];
                if (!rdm) return prev;
                return {
                  ...prev,
                  [careerId]: {
                    ...rdm,
                    steps: rdm.steps.map((s) => (s.id === stepId ? { ...s, isCompleted } : s)),
                  },
                };
              });
            }}
          />
        )}

        {activeSubTab === 'discover' && (
          <PassportDiscoverPotential
            onSelectCareerTrack={(careerTrack) => {
              setActiveSubTab('career_twin');
            }}
          />
        )}
      </div>

      {/* Drill-down Skill Detail Modal */}
      <AnimatePresence>
        {selectedSkill && (
          <PassportSkillDetailModal
            skill={selectedSkill}
            allEvidence={evidenceList}
            onClose={() => setSelectedSkill(null)}
            onTakeChallenge={(skillId) => {
              setSelectedSkill(null);
              handleTakeChallengeForSkill(skillId);
            }}
          />
        )}
      </AnimatePresence>

      {/* Share / Public Credential Modal */}
      <AnimatePresence>
        {isShareModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                      Share Verified Skill Passport
                    </h3>
                    <p className="text-xs text-slate-400 font-medium">
                      Publicly verifiable cryptographic credential link
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsShareModalOpen(false)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-sm font-bold"
                >
                  ✕
                </button>
              </div>

              {/* Passport Preview Card */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-950 via-slate-900 to-teal-950 text-white border border-indigo-800/40 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-teal-300 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" /> NEC VERIFIED TALENT ID
                  </span>
                  <span className="text-slate-400 font-mono">#NEC-2026-CS-0501</span>
                </div>

                <div className="space-y-0.5">
                  <h4 className="text-lg font-black tracking-tight">K. Mansoor Pattan</h4>
                  <p className="text-xs text-slate-300 font-medium">
                    B.Tech Computer Science & Engineering • 4th Semester • CGPA: 9.1
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800 text-[11px]">
                  <div>
                    <span className="text-slate-400 text-[9px] uppercase font-bold block">Top Skill</span>
                    <span className="font-bold text-teal-300">SQL & DB (85%)</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[9px] uppercase font-bold block">Target Match</span>
                    <span className="font-bold text-indigo-300">Data / SDE (84%)</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[9px] uppercase font-bold block">Proofs</span>
                    <span className="font-bold text-amber-300">{evidenceList.length} Verified</span>
                  </div>
                </div>
              </div>

              {/* Share Options */}
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-extrabold text-slate-700 dark:text-slate-300 block mb-1">
                    Public Verification URL
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value="https://neclearn.ac.in/passport/verify/23JR1A0501"
                      className="flex-1 px-3 py-2 rounded-xl text-xs bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-slate-600 dark:text-slate-300"
                    />
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText("https://neclearn.ac.in/passport/verify/23JR1A0501");
                        setCopiedLink(true);
                        setTimeout(() => setCopiedLink(false), 2500);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shrink-0 transition-all"
                    >
                      {copiedLink ? "✓ Copied!" : "Copy Link"}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <button
                    onClick={() => {
                      alert("LinkedIn Verified Skill Certificate badge link ready for export.");
                    }}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-500 text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center justify-center gap-2 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/20 transition-all"
                  >
                    <Award className="w-4 h-4 text-blue-600" />
                    Add to LinkedIn
                  </button>

                  <button
                    onClick={() => {
                      alert("Resume-Ready JSON-LD schema copied for ATS verification engines.");
                    }}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-teal-500 text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center justify-center gap-2 hover:bg-teal-50/40 dark:hover:bg-teal-950/20 transition-all"
                  >
                    <Download className="w-4 h-4 text-teal-600" />
                    Export ATS JSON-LD
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                <button
                  onClick={() => setIsShareModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
