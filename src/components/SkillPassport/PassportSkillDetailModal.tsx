import React from 'react';
import { motion } from 'motion/react';
import {
  ShieldCheck,
  CheckCircle2,
  Zap,
  Code2,
  Calendar,
  Award,
  ArrowRight,
  ExternalLink,
  Cpu
} from 'lucide-react';
import { DemonstratedSkill, PassportEvidence } from '../../types';

interface PassportSkillDetailModalProps {
  skill: DemonstratedSkill | null;
  allEvidence: PassportEvidence[];
  onClose: () => void;
  onTakeChallenge: (skillId: string) => void;
}

export const PassportSkillDetailModal: React.FC<PassportSkillDetailModalProps> = ({
  skill,
  allEvidence,
  onClose,
  onTakeChallenge,
}) => {
  if (!skill) return null;

  const skillEvidence = allEvidence.filter((e) => e.skillId === skill.id || e.skillName === skill.name);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-slate-800 shadow-2xl space-y-5 p-6 custom-scrollbar"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold bg-indigo-500/10 text-indigo-700 dark:text-indigo-300">
                {skill.category}
              </span>
              <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                {skill.levelLabel}
              </span>
            </div>
            <h3 className="text-xl font-black text-slate-900 dark:text-slate-100">
              {skill.name}
            </h3>
            <p className="text-xs text-slate-400 font-medium">
              Platform Evidence Ledger • Last verified on {skill.lastVerified}
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-lg font-bold p-1"
          >
            ✕
          </button>
        </div>

        {/* Capability Score & Progress */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-extrabold text-slate-700 dark:text-slate-300">
              Demonstrated Capability Score
            </span>
            <span className="text-lg font-black text-indigo-600 dark:text-indigo-400">
              {skill.capabilityScore}%
            </span>
          </div>

          <div className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-teal-500 to-emerald-500"
              style={{ width: `${skill.capabilityScore}%` }}
            />
          </div>
        </div>

        {/* Verified Evidence Proofs */}
        <div className="space-y-3">
          <h4 className="text-xs font-extrabold text-slate-900 dark:text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            Verified Proof Artifacts ({skillEvidence.length > 0 ? skillEvidence.length : skill.evidenceSummary.length})
          </h4>

          <div className="space-y-2">
            {skillEvidence.length > 0 ? (
              skillEvidence.map((ev) => (
                <div
                  key={ev.id}
                  className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded-md text-[9px] font-black bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      ✓ {ev.verificationStatus}
                    </span>
                    <span className="text-[10px] text-slate-400 font-semibold">{ev.date}</span>
                  </div>

                  <h5 className="text-xs font-extrabold text-slate-900 dark:text-slate-100">
                    {ev.title}
                  </h5>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                    {ev.details}
                  </p>

                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-100 dark:border-slate-700/60">
                    <span>Verifier: <strong className="text-slate-700 dark:text-slate-200">{ev.verifier}</strong></span>
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">{ev.scoreOrMetric}</span>
                  </div>
                </div>
              ))
            ) : (
              skill.evidenceSummary.map((sum, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  <span className="text-emerald-500 font-bold">✓</span> {sum}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Next Level Progression Checklist */}
        <div className="space-y-3">
          <h4 className="text-xs font-extrabold text-slate-900 dark:text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-amber-500" />
            Next Level Milestones (To Reach Level {skill.level + 1})
          </h4>

          <div className="space-y-2">
            {skill.nextLevelRequirements.map((req, idx) => (
              <div
                key={idx}
                className="p-3 rounded-2xl bg-amber-50/40 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 flex items-start gap-2 text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                <span className="w-4 h-4 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center text-[10px] font-black shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{req}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
          >
            Close
          </button>

          <button
            onClick={() => {
              onClose();
              onTakeChallenge(skill.id);
            }}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 text-white font-extrabold text-xs flex items-center gap-1.5 shadow-md shadow-teal-500/20"
          >
            <Zap className="w-3.5 h-3.5" /> ⚡ Prove Next Level Challenge
          </button>
        </div>
      </motion.div>
    </div>
  );
};
