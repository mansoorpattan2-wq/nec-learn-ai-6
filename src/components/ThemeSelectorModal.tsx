import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sun,
  Moon,
  Check,
  Palette,
  Building2,
  BookOpen,
  UserCheck,
  Sparkles,
  X,
  Sparkle,
  Briefcase,
  Layers,
  Cpu,
  ShieldCheck
} from 'lucide-react';
import { UserProfile, BranchCode, UserRole } from '../types';

interface ThemeSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  aestheticStyle: string;
  setAestheticStyle: (style: string) => void;
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  currentBranch: BranchCode;
  onBranchChange: (b: BranchCode) => void;
  currentSemester: number;
  onSemesterChange: (sem: number) => void;
}

export const ThemeSelectorModal: React.FC<ThemeSelectorModalProps> = ({
  isOpen,
  onClose,
  isDarkMode,
  setIsDarkMode,
  aestheticStyle,
  setAestheticStyle,
  user,
  setUser,
  currentBranch,
  onBranchChange,
  currentSemester,
  onSemesterChange,
}) => {
  const [accentTheme, setAccentTheme] = useState<'indigo' | 'emerald' | 'purple' | 'amber'>('indigo');

  if (!isOpen) return null;

  const branches: BranchCode[] = ['CSE', 'ECE', 'EEE', 'MECH', 'CIVIL', 'IT', 'AI_DS'];
  const semesters = [1, 2, 3, 4, 5, 6, 7, 8];

  const handleRoleSelect = (role: UserRole) => {
    setUser((prev) => ({ ...prev, role }));
  };

  const aesthetics = [
    {
      id: 'glass',
      title: '💎 Frosted Glassmorphism',
      badge: 'Popular',
      description: 'Translucent glass containers, high backdrop blur (blur-xl), soft ambient glows.',
      icon: Layers,
      themeColor: 'from-cyan-500 to-indigo-600',
    },
    {
      id: 'professional',
      title: '💼 Professional Executive',
      badge: 'Corporate',
      description: 'Crisp high-contrast borders, structured academic cards, executive contrast.',
      icon: Briefcase,
      themeColor: 'from-slate-700 to-indigo-900',
    },
    {
      id: 'cyber',
      title: '⚡ Cyber Midnight Glass',
      badge: 'Futuristic',
      description: 'Glossy dark obsidian canvas with vibrant electric cyan & indigo highlights.',
      icon: Cpu,
      themeColor: 'from-teal-400 to-indigo-600',
    },
    {
      id: 'minimal',
      title: '⚙️ Minimalist Titanium',
      badge: 'Clean',
      description: 'Flat metallic slate borders, zero clutter, compact refined spacing.',
      icon: ShieldCheck,
      themeColor: 'from-zinc-500 to-slate-700',
    },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="bg-white dark:bg-slate-900 rounded-[28px] max-w-xl w-full shadow-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh]"
        >
          {/* Modal Header */}
          <div className="p-6 border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-teal-500 p-0.5 shadow-md flex items-center justify-center">
                <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
                  <Palette className="w-5 h-5 text-teal-400" />
                </div>
              </div>
              <div>
                <h2 className="font-black text-base text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  UI Aesthetic & Theme Selector
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  Select your preferred UI style: Professional, Glassmorphism, Cyber & more
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 overflow-y-auto space-y-6 custom-scrollbar text-xs">
            
            {/* 1. Visual Aesthetic Style Options (Glass, Professional, Cyber, Minimal) */}
            <div className="space-y-3">
              <label className="font-black text-slate-900 dark:text-slate-100 text-xs flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-500" /> Choose UI Design Style
                </span>
                <span className="text-[10px] text-teal-600 dark:text-teal-400 font-extrabold uppercase tracking-wider">
                  Live Applied
                </span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {aesthetics.map((a) => {
                  const isSelected = aestheticStyle === a.id;
                  const Icon = a.icon;
                  return (
                    <motion.button
                      key={a.id}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => setAestheticStyle(a.id)}
                      className={`p-4 rounded-2xl border text-left transition-all relative flex flex-col justify-between gap-3 ${
                        isSelected
                          ? 'bg-gradient-to-br from-indigo-500/10 via-teal-500/5 to-slate-500/10 dark:from-indigo-950/70 dark:to-slate-900 border-indigo-500 ring-2 ring-indigo-500/30 shadow-md'
                          : 'bg-slate-50/80 dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-700/80 hover:border-indigo-300 dark:hover:border-indigo-700'
                      }`}
                    >
                      <div className="flex items-start justify-between w-full">
                        <div className="flex items-center gap-2.5">
                          <div className={`p-2 rounded-xl bg-gradient-to-r ${a.themeColor} text-white shadow-sm`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="font-black text-xs text-slate-900 dark:text-slate-100 block">
                              {a.title}
                            </span>
                            <span className="text-[10px] font-extrabold px-1.5 py-0.2 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 uppercase">
                              {a.badge}
                            </span>
                          </div>
                        </div>

                        {isSelected && (
                          <div className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" />
                          </div>
                        )}
                      </div>

                      <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                        {a.description}
                      </p>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* 2. Dark / Light Mode Toggle */}
            <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <label className="font-extrabold text-slate-800 dark:text-slate-200 text-xs flex items-center gap-2">
                <Sun className="w-4 h-4 text-amber-500" /> Color Mode Appearance
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setIsDarkMode(false)}
                  className={`p-3.5 rounded-2xl border flex items-center gap-3 transition-all ${
                    !isDarkMode
                      ? 'bg-gradient-to-r from-indigo-50 to-teal-50 dark:from-slate-800 dark:to-slate-800 border-indigo-500 ring-2 ring-indigo-500/30 text-slate-900 font-black shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100'
                  }`}
                >
                  <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <Sun className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <div className="font-extrabold text-xs text-slate-900 dark:text-slate-100">Light Mode</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Clean Crisp Daylight</div>
                  </div>
                  {!isDarkMode && <Check className="w-4 h-4 text-indigo-600 ml-auto" />}
                </button>

                <button
                  onClick={() => setIsDarkMode(true)}
                  className={`p-3.5 rounded-2xl border flex items-center gap-3 transition-all ${
                    isDarkMode
                      ? 'bg-slate-800 border-indigo-500 ring-2 ring-indigo-500/30 text-white font-black shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100'
                  }`}
                >
                  <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
                    <Moon className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <div className="font-extrabold text-xs text-slate-900 dark:text-slate-100">Dark Mode</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Eye-Safe Twilight</div>
                  </div>
                  {isDarkMode && <Check className="w-4 h-4 text-teal-400 ml-auto" />}
                </button>
              </div>
            </div>

            {/* 3. Branch & Academic Specialization */}
            <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <label className="font-extrabold text-slate-800 dark:text-slate-200 text-xs flex items-center gap-2">
                <Building2 className="w-4 h-4 text-teal-500" /> Department Branch
              </label>
              <div className="grid grid-cols-4 gap-2">
                {branches.map((b) => (
                  <button
                    key={b}
                    onClick={() => onBranchChange(b)}
                    className={`p-2.5 rounded-2xl border text-center font-extrabold text-xs transition-all ${
                      currentBranch === b
                        ? 'bg-gradient-to-r from-indigo-600 to-teal-600 text-white border-transparent shadow-md shadow-indigo-500/20'
                        : 'bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Semester Selection */}
            <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <label className="font-extrabold text-slate-800 dark:text-slate-200 text-xs flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-indigo-500" /> Academic Semester (R23 Syllabus)
              </label>
              <div className="grid grid-cols-4 gap-2">
                {semesters.map((sem) => (
                  <button
                    key={sem}
                    onClick={() => onSemesterChange(sem)}
                    className={`p-2.5 rounded-2xl border text-center font-extrabold text-xs transition-all ${
                      currentSemester === sem
                        ? 'bg-indigo-600 text-white border-transparent shadow-md'
                        : 'bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    Sem {sem}
                  </button>
                ))}
              </div>
            </div>

            {/* 5. User Portal Role */}
            <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <label className="font-extrabold text-slate-800 dark:text-slate-200 text-xs flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-emerald-500" /> Active Portal Mode
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'student', label: '🎓 Student', desc: 'Syllabus & AI Tutor' },
                  { id: 'faculty', label: '👨‍🏫 Faculty', desc: 'Quiz & Uploads' },
                  { id: 'admin', label: '🛡️ Admin', desc: 'Campus Analytics' },
                ].map((r) => (
                  <button
                    key={r.id}
                    onClick={() => handleRoleSelect(r.id as UserRole)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      user.role === r.id
                        ? 'bg-gradient-to-r from-indigo-600 to-teal-600 text-white border-transparent shadow-md'
                        : 'bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <div className="font-extrabold text-xs">{r.label}</div>
                    <div className={`text-[10px] ${user.role === r.id ? 'text-indigo-100' : 'text-slate-400'}`}>
                      {r.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Modal Footer */}
          <div className="p-4 border-t border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
              <Sparkle className="w-3.5 h-3.5 text-amber-500" /> Visual theme saved live
            </div>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700 text-white font-black text-xs shadow-md shadow-indigo-500/20 transition-all"
            >
              Apply Theme & Continue
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
