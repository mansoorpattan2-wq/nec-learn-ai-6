import React from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Flame,
  Zap,
  Coins,
  TrendingUp,
  BarChart3,
  CheckCircle2,
  Lock,
  Trophy
} from 'lucide-react';
import { UserProfile, LeaderboardUser } from '../types';
import { mockLeaderboard } from '../data/mockData';

interface GamificationAndAnalyticsProps {
  user: UserProfile;
}

export const GamificationAndAnalytics: React.FC<GamificationAndAnalyticsProps> = ({ user }) => {
  const leaderboard: LeaderboardUser[] = mockLeaderboard;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="space-y-6"
    >
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-indigo-900 rounded-[28px] p-6 text-white shadow-xl shadow-orange-500/10 flex flex-col sm:flex-row items-center justify-between gap-6 border border-white/10">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-amber-300" />
            <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-black border border-white/10 tracking-wide uppercase">
              Rank #2 in CSE Branch
            </span>
          </div>
          <h1 className="text-2xl font-black tracking-tight">Student Leaderboard & Analytics</h1>
          <p className="text-xs text-amber-100/90 font-medium max-w-xl">
            Track your study hours, quiz accuracy, weak topics, and earn badges on NEC Learn AI.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4.5 rounded-2xl border border-white/10 self-stretch sm:self-auto justify-center">
          <div className="text-center">
            <span className="text-[11px] text-amber-200 block font-bold">Level</span>
            <span className="text-2xl font-black text-white">Lvl {user.level}</span>
          </div>
          <div className="w-px h-8 bg-white/20" />
          <div className="text-center">
            <span className="text-[11px] text-amber-200 block font-bold">Total XP</span>
            <span className="text-2xl font-black text-white">{user.xpPoints}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Campus Leaderboard Table (2 cols) */}
        <div className="lg:col-span-2 m3-card p-6 space-y-4">
          <h2 className="font-black text-sm text-slate-900 dark:text-slate-100 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <span className="flex items-center gap-2">
              <Trophy className="w-4.5 h-4.5 text-amber-500" /> NEC Campus XP Leaderboard
            </span>
            <span className="text-xs text-slate-400 font-bold">Updated Live</span>
          </h2>

          <div className="space-y-2">
            {leaderboard.map((student, idx) => {
              const isCurrentUser = student.name === user.name;
              return (
                <motion.div
                  key={student.rank}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 transition-all ${
                    isCurrentUser
                      ? 'bg-amber-500/10 dark:bg-amber-950/60 border-amber-500 ring-2 ring-amber-500/30 font-bold shadow-sm'
                      : 'bg-slate-50/80 dark:bg-slate-800/50 border-slate-200/80 dark:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-2xl flex items-center justify-center font-black text-xs shadow-sm ${
                        student.rank === 1
                          ? 'bg-gradient-to-tr from-amber-500 to-yellow-400 text-white shadow-amber-500/30'
                          : student.rank === 2
                          ? 'bg-slate-300 dark:bg-slate-700 text-slate-800 dark:text-slate-100'
                          : 'bg-amber-800/20 text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      #{student.rank}
                    </div>

                    <img
                      src={student.avatarUrl}
                      alt={student.name}
                      className="w-9 h-9 rounded-2xl object-cover border border-slate-200 dark:border-slate-700 shadow-sm"
                    />

                    <div>
                      <h3 className="font-extrabold text-xs text-slate-900 dark:text-slate-100">
                        {student.name} {isCurrentUser && '(You)'}
                      </h3>
                      <p className="text-[10px] text-slate-400 font-semibold">
                        {student.rollNo} • {student.branch} Sem {student.semester}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="flex items-center gap-1 text-xs font-black text-orange-500">
                      <Flame className="w-3.5 h-3.5 fill-orange-500" /> {student.streakDays}d
                    </span>
                    <span className="flex items-center gap-1 text-xs font-black text-indigo-600 dark:text-indigo-400">
                      <Zap className="w-3.5 h-3.5 fill-indigo-500" /> {student.xpPoints} XP
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Badges Collection (1 col) */}
        <div className="m3-card p-6 space-y-4">
          <h2 className="font-black text-sm text-slate-900 dark:text-slate-100 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <Award className="w-4.5 h-4.5 text-indigo-600" /> Achievement Badges
          </h2>

          <div className="space-y-2">
            {user.badges.map((bdg, idx) => (
              <motion.div
                key={bdg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className={`p-3 rounded-2xl border flex items-center gap-3 ${
                  bdg.isUnlocked
                    ? 'bg-indigo-500/10 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-800'
                    : 'bg-slate-50 dark:bg-slate-800/30 border-slate-200 dark:border-slate-700 opacity-60'
                }`}
              >
                <div className="text-xl p-2 rounded-2xl bg-white dark:bg-slate-800 shadow-sm shrink-0 border border-slate-200 dark:border-slate-700">
                  {bdg.icon}
                </div>
                <div>
                  <h3 className="font-extrabold text-xs text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    {bdg.title}
                    {bdg.isUnlocked ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 inline" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-slate-400 inline" />
                    )}
                  </h3>
                  <p className="text-[10px] text-slate-400 font-semibold mt-0.5">{bdg.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

    </motion.div>
  );
};

