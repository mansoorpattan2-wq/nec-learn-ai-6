import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  Flame,
  Zap,
  Coins,
  ArrowRight,
  BookOpen,
  FileText,
  HelpCircle,
  TrendingUp,
  Clock,
  Calendar,
  AlertCircle,
  Bot,
  MessageSquare,
  Award,
  Bell,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { UserProfile, Announcement, Resource } from '../types';

interface DashboardProps {
  user: UserProfile;
  announcements?: Announcement[];
  recentResources?: Resource[];
  setActiveTab?: (tab: string) => void;
  onAskAiQuick?: (prompt: string, mode?: string) => void;
  currentBranch?: string;
  currentSemester?: number;
  onNavigate?: (tab: string) => void;
  onAskAiTutor?: (prompt: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  user,
  announcements = [],
  recentResources = [],
  setActiveTab,
  onAskAiQuick,
  onNavigate,
  onAskAiTutor,
}) => {
  const [showTeluguQuote, setShowTeluguQuote] = useState(false);
  const [customPrompt, setCustomPrompt] = useState('');

  const quotes = {
    english: "Engineering is not merely about building machines; it's about solving real-world problems with intelligence and courage.",
    telugu: "ఇంజనీరింగ్ అంటే కేవలం యంత్రాలు తయారు చేయడం కాదు, మేధస్సు మరియు ధైర్యంతో నిజ ప్రపంచ సమస్యలను పరిష్కరించడం."
  };

  const navigateTo = (tab: string) => {
    if (setActiveTab) setActiveTab(tab);
    if (onNavigate) onNavigate(tab);
  };

  const askAi = (prompt: string, mode?: string) => {
    if (onAskAiQuick) onAskAiQuick(prompt, mode);
    else if (onAskAiTutor) onAskAiTutor(prompt);
  };

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customPrompt.trim()) {
      askAi(customPrompt);
      setCustomPrompt('');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="space-y-6"
    >
      
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-indigo-950 via-indigo-900 to-slate-900 p-6 sm:p-8 text-white shadow-2xl shadow-indigo-950/20 border border-indigo-800/40">
        <div className="absolute -right-12 -bottom-12 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none animate-ai-pulse" />
        <div className="absolute right-1/3 -top-12 w-56 h-56 bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-bold text-teal-300 border border-white/15">
                {user.collegeName}
              </span>
              <span className="px-3 py-1 rounded-full bg-indigo-500/30 backdrop-blur-md text-xs font-bold text-indigo-200 border border-indigo-400/20">
                {user.branch} • Semester {user.semester}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              Welcome back, <span className="bg-gradient-to-r from-teal-300 via-cyan-200 to-amber-200 bg-clip-text text-transparent">{user.name}</span>! 👋
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-medium">
              You are on a <span className="font-extrabold text-amber-400">{user.streakDays}-day active learning streak</span>. Mid-II Autonomous Exams start in 14 days!
            </p>
          </div>

          {/* Gamification Stats Block */}
          <div className="grid grid-cols-3 gap-3 bg-white/10 backdrop-blur-xl p-3.5 rounded-2xl border border-white/15 min-w-[290px]">
            <motion.div whileHover={{ scale: 1.03 }} className="text-center p-2.5 rounded-xl bg-orange-500/15 border border-orange-500/30">
              <div className="flex items-center justify-center gap-1 text-orange-400 font-black text-xl">
                <Flame className="w-5 h-5 fill-orange-500 animate-bounce" />
                <span>{user.streakDays}</span>
              </div>
              <div className="text-[10px] text-slate-200 font-bold uppercase tracking-wider mt-0.5">Day Streak</div>
            </motion.div>

            <motion.div whileHover={{ scale: 1.03 }} className="text-center p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30">
              <div className="flex items-center justify-center gap-1 text-amber-300 font-black text-xl">
                <Zap className="w-5 h-5 fill-amber-400" />
                <span>{user.xpPoints}</span>
              </div>
              <div className="text-[10px] text-slate-200 font-bold uppercase tracking-wider mt-0.5">XP Points</div>
            </motion.div>

            <motion.div whileHover={{ scale: 1.03 }} className="text-center p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30">
              <div className="flex items-center justify-center gap-1 text-emerald-400 font-black text-xl">
                <Coins className="w-5 h-5" />
                <span>{user.coins}</span>
              </div>
              <div className="text-[10px] text-slate-200 font-bold uppercase tracking-wider mt-0.5">Coins</div>
            </motion.div>
          </div>
        </div>

        {/* Motivational Quote Banner */}
        <div className="mt-6 pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <p className="text-slate-300 italic flex items-center gap-2 font-medium">
            <span className="text-teal-400 font-bold text-base">"</span>
            {showTeluguQuote ? quotes.telugu : quotes.english}
            <span className="text-teal-400 font-bold text-base">"</span>
          </p>
          <button
            onClick={() => setShowTeluguQuote(!showTeluguQuote)}
            className="px-3 py-1 rounded-xl bg-white/15 hover:bg-white/25 text-teal-300 font-bold transition-all shrink-0 text-[11px] self-start sm:self-auto border border-white/10"
          >
            {showTeluguQuote ? 'Switch to English' : 'తెలుగు వెర్షన్'}
          </button>
        </div>
      </div>

      {/* Quick AI Assistant Shortcut Bar */}
      <div className="m3-card p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-indigo-500/10 dark:bg-indigo-400/10 text-indigo-600 dark:text-indigo-400">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                Ask NEC Learn AI Tutor
                <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 text-[10px] font-bold">R23 Syllabus</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                Instant answers, formulas, diagrams & interview prep for {user.branch}
              </p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-extrabold border border-emerald-500/20 flex items-center gap-1.5 self-start sm:self-auto">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" /> Gemini 3.6 Flash Active
          </span>
        </div>

        {/* Input Form */}
        <form onSubmit={handleQuickSubmit} className="flex items-center gap-2">
          <input
            type="text"
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="Ask AI anything... e.g. Explain OSI Model, Teach me Java Inheritance, or Solve DBMS B-Tree problem"
            className="flex-1 px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800/80 text-xs font-semibold text-slate-800 dark:text-slate-100 placeholder-slate-400 outline-none focus:ring-2 focus:ring-indigo-500 border border-slate-200 dark:border-slate-700/80 shadow-inner"
          />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-teal-600 hover:from-indigo-700 hover:to-teal-700 text-white font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-indigo-500/25 transition-all shrink-0"
          >
            <Sparkles className="w-4 h-4" /> Ask AI
          </motion.button>
        </form>

        {/* Suggested Quick Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[11px] text-slate-400 font-extrabold mr-1">Suggested:</span>
          <button
            onClick={() => askAi('Explain OSI model in detail with diagrams')}
            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 text-xs font-bold border border-slate-200 dark:border-slate-700 transition-colors"
          >
            🌐 Explain OSI Model
          </button>
          <button
            onClick={() => askAi('Teach me Java inheritance with clear code example')}
            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 text-xs font-bold border border-slate-200 dark:border-slate-700 transition-colors"
          >
            ☕ Teach Java Inheritance
          </button>
          <button
            onClick={() => askAi('Solve B-Tree insertion step by step', 'solve')}
            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 text-xs font-bold border border-slate-200 dark:border-slate-700 transition-colors"
          >
            🧮 Solve DBMS Question
          </button>
          <button
            onClick={() => askAi('Explain CPU Scheduling algorithms like I am 10 years old', 'simplify')}
            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 text-xs font-bold border border-slate-200 dark:border-slate-700 transition-colors"
          >
            👶 Explain Like I'm 10
          </button>
        </div>
      </div>

      {/* Verified Skill Passport Spotlight Banner */}
      <div className="bg-gradient-to-r from-teal-950 via-slate-900 to-indigo-950 rounded-3xl p-6 text-white border border-teal-800/40 shadow-xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-xl">
          <div className="flex items-center gap-2">
            <span className="px-3 py-0.5 rounded-full bg-teal-500/20 text-teal-300 text-xs font-black border border-teal-400/30 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
              NEC SKILL PASSPORT • 6 DEMONSTRATED CAPABILITIES
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-bold">
              88% SDE-1 Readiness
            </span>
          </div>
          <h3 className="text-xl font-black tracking-tight text-white">
            Your Living Skill Ledger is Cryptographically Verified
          </h3>
          <p className="text-xs text-slate-300 font-medium">
            Evidence-backed credentials for SQL, Python, DSA, and OS. Complete the Level 4 Tree Optimization challenge to boost your AI Engineer match.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => navigateTo('skill_passport')}
            className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-400 hover:to-indigo-500 text-white text-xs font-black flex items-center gap-2 shadow-lg shadow-teal-500/25 transition-all"
          >
            <ShieldCheck className="w-4 h-4" /> Open Skill Passport
          </button>
        </div>
      </div>

      {/* Grid: Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Action 1: Chat with PDF */}
        <motion.div
          whileHover={{ y: -4 }}
          onClick={() => navigateTo('chat_pdf')}
          className="m3-card m3-card-interactive p-5 flex flex-col justify-between group"
        >
          <div>
            <div className="w-11 h-11 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
              Chat with PDF
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Upload engineering textbooks or notes for instant RAG answers & citations.
            </p>
          </div>
          <div className="mt-4 flex items-center text-xs font-extrabold text-indigo-600 dark:text-indigo-400">
            Open PDF AI <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </div>
        </motion.div>

        {/* Action 2: One-Day Before Exam Notes */}
        <motion.div
          whileHover={{ y: -4 }}
          onClick={() => navigateTo('notes_gen')}
          className="m3-card m3-card-interactive p-5 flex flex-col justify-between group"
        >
          <div>
            <div className="w-11 h-11 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-slate-100 group-hover:text-amber-600 dark:group-hover:text-amber-400">
              One-Day Exam Notes
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Generate high-yield revision sheets with 100% guaranteed exam questions.
            </p>
          </div>
          <div className="mt-4 flex items-center text-xs font-extrabold text-amber-600 dark:text-amber-400">
            Generate Notes <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </div>
        </motion.div>

        {/* Action 3: Practice Quiz */}
        <motion.div
          whileHover={{ y: -4 }}
          onClick={() => navigateTo('quiz')}
          className="m3-card m3-card-interactive p-5 flex flex-col justify-between group"
        >
          <div>
            <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <HelpCircle className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
              Quiz & Flashcards
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Test your knowledge on MCQs, coding challenges & spaced-repetition cards.
            </p>
          </div>
          <div className="mt-4 flex items-center text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
            Start Challenge <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </div>
        </motion.div>

        {/* Action 4: Attendance Safe Bunk */}
        <motion.div
          whileHover={{ y: -4 }}
          onClick={() => navigateTo('attendance_cgpa')}
          className="m3-card m3-card-interactive p-5 flex flex-col justify-between group"
        >
          <div>
            <div className="w-11 h-11 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
              Attendance & CGPA
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Calculate safe bunk classes to maintain 75% cutoff and predict SGPA.
            </p>
          </div>
          <div className="mt-4 flex items-center text-xs font-extrabold text-indigo-600 dark:text-indigo-400">
            Check Calculator <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </div>
        </motion.div>

      </div>

      {/* Grid: Continue Learning + Campus Announcements */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Continue Learning */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="m3-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                  Continue Learning
                </h2>
              </div>
              <button
                onClick={() => navigateTo('subjects')}
                className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
              >
                View All Subjects →
              </button>
            </div>

            <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-50 to-indigo-50/40 dark:from-slate-800/80 dark:to-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">
                  CS401PC • Unit 3
                </span>
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-slate-100">
                  Database Management Systems: SQL & Normalization
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  1NF, 2NF, 3NF, BCNF Lossless Decomposition & Triggers
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigateTo('subjects')}
                className="px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs shadow-md shadow-indigo-500/20 shrink-0"
              >
                Resume Unit 3
              </motion.button>
            </div>

            {/* Recent Notes Uploaded */}
            <div className="space-y-2.5 pt-2">
              <h3 className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
                Recent Notes & Question Papers
              </h3>
              <div className="space-y-2">
                {(recentResources || []).slice(0, 3).map((res) => (
                  <motion.div
                    key={res.id}
                    whileHover={{ x: 3 }}
                    onClick={() => navigateTo('subjects')}
                    className="p-3.5 rounded-2xl bg-slate-50/80 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-between gap-3 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-slate-900 dark:text-slate-100 line-clamp-1">
                          {res.title}
                        </h4>
                        <p className="text-[11px] text-slate-400 font-medium">
                          {res.author} • {res.fileSize}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 shrink-0">
                      View Notes →
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Right Column: Campus Announcements */}
        <div className="space-y-6">
          
          <div className="m3-card p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                  Campus Updates
                </h2>
              </div>
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Official</span>
            </div>

            <div className="space-y-3">
              {(announcements || []).map((anc) => (
                <div
                  key={anc.id}
                  className={`p-4 rounded-2xl border transition-all ${
                    anc.isUrgent
                      ? 'bg-rose-500/10 border-rose-500/20'
                      : 'bg-slate-50/80 dark:bg-slate-800/50 border-slate-200/80 dark:border-slate-700/80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${
                        anc.tag === 'Exam'
                          ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                          : anc.tag === 'Event'
                          ? 'bg-purple-500/15 text-purple-700 dark:text-purple-300'
                          : 'bg-blue-500/15 text-blue-700 dark:text-blue-300'
                      }`}
                    >
                      {anc.tag}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400">{anc.date}</span>
                  </div>
                  <h4 className="font-extrabold text-xs text-slate-900 dark:text-slate-100 leading-snug">
                    {anc.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed font-medium">
                    {anc.content}
                  </p>
                  <div className="mt-2 text-[10px] text-slate-400 font-semibold">
                    By {anc.authorName}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </motion.div>
  );
};

