import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  GraduationCap,
  Search,
  Bell,
  Sun,
  Moon,
  Flame,
  Zap,
  Coins,
  ChevronDown,
  UserCheck,
  Building2,
  BookOpen,
  Menu,
  Palette
} from 'lucide-react';
import { UserProfile, UserRole, BranchCode } from '../types';

interface HeaderProps {
  user: UserProfile;
  setUser?: React.Dispatch<React.SetStateAction<UserProfile>>;
  onUserUpdate?: (updated: UserProfile) => void;
  isDarkMode?: boolean;
  setIsDarkMode?: (val: boolean) => void;
  onOpenSearch?: () => void;
  onOpenThemeModal?: () => void;
  activeTab?: string;
  currentBranch?: BranchCode;
  currentSemester?: number;
  onBranchChange?: (branch: BranchCode) => void;
  onSemesterChange?: (semester: number) => void;
  onToggleSidebar?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  setUser,
  onUserUpdate,
  isDarkMode = false,
  setIsDarkMode,
  onOpenSearch,
  onOpenThemeModal,
  currentBranch,
  currentSemester,
  onBranchChange,
  onSemesterChange,
  onToggleSidebar,
}) => {
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const branches: BranchCode[] = ['CSE', 'ECE', 'EEE', 'MECH', 'CIVIL', 'IT', 'AI_DS'];
  const semesters = [1, 2, 3, 4, 5, 6, 7, 8];

  const handleRoleChange = (role: UserRole) => {
    if (setUser) {
      setUser((prev) => ({ ...prev, role }));
    } else if (onUserUpdate) {
      onUserUpdate({ ...user, role });
    }
    setShowRoleDropdown(false);
  };

  const handleBranchSelect = (b: BranchCode) => {
    if (onBranchChange) onBranchChange(b);
    if (setUser) setUser((prev) => ({ ...prev, branch: b }));
    else if (onUserUpdate) onUserUpdate({ ...user, branch: b });
  };

  const handleSemesterSelect = (sem: number) => {
    if (onSemesterChange) onSemesterChange(sem);
    if (setUser) setUser((prev) => ({ ...prev, semester: sem }));
    else if (onUserUpdate) onUserUpdate({ ...user, semester: sem });
  };

  const handleToggleDark = () => {
    if (setIsDarkMode) {
      setIsDarkMode(!isDarkMode);
    } else {
      document.documentElement.classList.toggle('dark');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Left: Brand Logo & College Name */}
        <div className="flex items-center gap-3">
          {onToggleSidebar && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={onToggleSidebar}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
            >
              <Menu className="w-5 h-5" />
            </motion.button>
          )}
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 2 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-teal-500 to-amber-400 p-0.5 shadow-md shadow-indigo-500/15 flex items-center justify-center cursor-pointer"
          >
            <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-teal-400" />
            </div>
          </motion.div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg bg-gradient-to-r from-indigo-600 via-teal-600 to-indigo-800 bg-clip-text text-transparent dark:from-indigo-400 dark:via-teal-300 dark:to-indigo-200 tracking-tight">
                NEC Learn AI
              </span>
              <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-500/10 dark:bg-indigo-400/10 text-indigo-600 dark:text-indigo-300 rounded-full border border-indigo-500/20">
                R23 M3
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium hidden sm:block leading-none mt-0.5">
              Narasaraopeta Engineering College
            </p>
          </div>
        </div>

        {/* Center: Branch & Semester Selectors */}
        <div className="hidden md:flex items-center gap-2 bg-slate-100/90 dark:bg-slate-800/80 p-1 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 shadow-inner">
          <div className="flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <Building2 className="w-3.5 h-3.5 text-indigo-500" />
            <select
              value={currentBranch || user.branch}
              onChange={(e) => handleBranchSelect(e.target.value as BranchCode)}
              className="bg-transparent font-bold text-slate-800 dark:text-slate-100 outline-none cursor-pointer"
            >
              {branches.map((b) => (
                <option key={b} value={b} className="dark:bg-slate-800 text-slate-900 dark:text-slate-100">
                  {b}
                </option>
              ))}
            </select>
          </div>
          <div className="w-px h-4 bg-slate-300 dark:bg-slate-700" />
          <div className="flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <BookOpen className="w-3.5 h-3.5 text-teal-500" />
            <select
              value={currentSemester || user.semester}
              onChange={(e) => handleSemesterSelect(Number(e.target.value))}
              className="bg-transparent font-bold text-slate-800 dark:text-slate-100 outline-none cursor-pointer"
            >
              {semesters.map((sem) => (
                <option key={sem} value={sem} className="dark:bg-slate-800 text-slate-900 dark:text-slate-100">
                  Semester {sem}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Universal Search Bar Trigger */}
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={onOpenSearch}
          className="flex-1 max-w-xs hidden sm:flex items-center gap-2.5 px-3.5 py-2 text-xs text-slate-400 bg-slate-100 dark:bg-slate-800/70 hover:bg-slate-200/80 dark:hover:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/80 transition-all text-left shadow-sm"
        >
          <Search className="w-4 h-4 text-slate-400" />
          <span className="truncate font-medium">Search Notes, PDFs, AI Chat...</span>
          <kbd className="ml-auto hidden lg:inline-block px-1.5 py-0.5 text-[10px] bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400 rounded-md font-mono">
            ⌘K
          </kbd>
        </motion.button>

        {/* Right Action Icons */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          
          {/* XP & Streak Counters */}
          <div className="hidden xl:flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-orange-500/10 border border-orange-500/20 text-xs font-extrabold text-orange-600 dark:text-orange-400">
              <Flame className="w-4 h-4 fill-orange-500 text-orange-500 animate-pulse" />
              <span>{user.streakDays}d</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs font-extrabold text-amber-600 dark:text-amber-400">
              <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span>{user.xpPoints} XP</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
              <Coins className="w-4 h-4 text-emerald-500" />
              <span>{user.coins}</span>
            </div>
          </div>

          {/* Role Switcher Pill */}
          <div className="relative">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowRoleDropdown(!showRoleDropdown)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-2xl bg-indigo-500/10 dark:bg-indigo-400/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20 hover:bg-indigo-500/20 transition-all"
            >
              <UserCheck className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span className="capitalize">{user.role}</span>
              <ChevronDown className={`w-3 h-3 transition-transform ${showRoleDropdown ? 'rotate-180' : ''}`} />
            </motion.button>

            <AnimatePresence>
              {showRoleDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 py-1.5 z-50 overflow-hidden"
                >
                  <div className="px-3.5 py-1.5 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                    Switch Active Role
                  </div>
                  <button
                    onClick={() => handleRoleChange('student')}
                    className={`w-full text-left px-3.5 py-2 text-xs font-semibold flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-700/80 transition-colors ${
                      user.role === 'student' ? 'text-indigo-600 font-extrabold bg-indigo-50 dark:bg-indigo-950/60' : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    🎓 Student Portal
                  </button>
                  <button
                    onClick={() => handleRoleChange('faculty')}
                    className={`w-full text-left px-3.5 py-2 text-xs font-semibold flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-700/80 transition-colors ${
                      user.role === 'faculty' ? 'text-indigo-600 font-extrabold bg-indigo-50 dark:bg-indigo-950/60' : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    👨‍🏫 Faculty Desk
                  </button>
                  <button
                    onClick={() => handleRoleChange('admin')}
                    className={`w-full text-left px-3.5 py-2 text-xs font-semibold flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-700/80 transition-colors ${
                      user.role === 'admin' ? 'text-indigo-600 font-extrabold bg-indigo-50 dark:bg-indigo-950/60' : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    🛡️ Admin Console
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Notifications Bell */}
          <div className="relative">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-2xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900 animate-ping" />
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900" />
            </motion.button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-3.5 z-50"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-700">
                    <span className="font-extrabold text-xs text-slate-800 dark:text-slate-200">Campus Alerts</span>
                    <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 cursor-pointer hover:underline">Mark all read</span>
                  </div>
                  <div className="mt-2 space-y-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900">
                      <p className="font-bold text-slate-800 dark:text-slate-200">📢 Mid-II Examination Schedule</p>
                      <p className="text-slate-500 dark:text-slate-400 text-[11px] mt-0.5">JNTUK autonomous exams start Aug 10th. Hall tickets ready.</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-700/50">
                      <p className="font-bold text-slate-800 dark:text-slate-200">💻 DBMS Assignment #3 Extended</p>
                      <p className="text-slate-500 dark:text-slate-400 text-[11px] mt-0.5">Deadline updated to July 29th by Dr. Srinivasa Rao.</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Theme & Customization Palette Button */}
          {onOpenThemeModal && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={onOpenThemeModal}
              className="p-2 rounded-2xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors bg-indigo-50/50 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-800/60"
              title="Theme & Customization Selector"
            >
              <Palette className="w-5 h-5 text-indigo-600 dark:text-teal-400" />
            </motion.button>
          )}

          {/* Dark/Light Mode Toggle */}
          <motion.button
            whileTap={{ scale: 0.9, rotate: 15 }}
            onClick={handleToggleDark}
            className="p-2 rounded-2xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Toggle light/dark theme"
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-600" />}
          </motion.button>

          {/* User Avatar */}
          <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
            <motion.img
              whileHover={{ scale: 1.08 }}
              src={user.avatarUrl}
              alt={user.name}
              className="w-9 h-9 rounded-2xl object-cover ring-2 ring-indigo-500/30 shadow-sm"
            />
            <div className="hidden xl:block text-left">
              <div className="text-xs font-extrabold text-slate-800 dark:text-slate-200 leading-tight">{user.name}</div>
              <div className="text-[10px] text-slate-400 font-semibold">{user.rollNo || user.role}</div>
            </div>
          </div>

        </div>

      </div>
    </header>
  );
};

