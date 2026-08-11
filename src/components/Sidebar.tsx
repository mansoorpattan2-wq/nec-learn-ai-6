import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  BookOpen,
  Bot,
  FileText,
  Sparkles,
  HelpCircle,
  Camera,
  TrendingUp,
  Award,
  Download,
  Users,
  ShieldAlert,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { UserRole } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole: UserRole;
  isMobileOpen?: boolean;
  setIsMobileOpen?: (val: boolean) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  userRole,
  isMobileOpen,
  setIsMobileOpen,
  isOpen,
  onClose,
}) => {
  const openState = isMobileOpen ?? isOpen ?? false;

  const handleClose = () => {
    if (setIsMobileOpen) setIsMobileOpen(false);
    if (onClose) onClose();
  };

  const handleSelect = (id: string) => {
    setActiveTab(id);
    handleClose();
  };

  const mainNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
    { id: 'skill_passport', label: 'NEC Skill Passport', icon: ShieldCheck, badge: 'Verified' },
    { id: 'subjects', label: 'Subjects & Units', icon: BookOpen, badge: 'R23' },
    { id: 'tutor', label: 'AI Tutor', icon: Bot, badge: 'Gemini 3.6' },
    { id: 'chat_pdf', label: 'Chat with PDF', icon: FileText, badge: 'RAG' },
    { id: 'notes_gen', label: 'AI Notes Generator', icon: Sparkles, badge: 'New' },
    { id: 'quiz', label: 'Quizzes & Flashcards', icon: HelpCircle, badge: null },
    { id: 'ocr', label: 'OCR Notes Extractor', icon: Camera, badge: 'AI' },
    { id: 'attendance_cgpa', label: 'Attendance & CGPA', icon: TrendingUp, badge: null },
    { id: 'leaderboard', label: 'Leaderboard & XP', icon: Award, badge: 'Top 10' },
    { id: 'offline', label: 'Offline Library', icon: Download, badge: null },
  ];

  const roleNavItems = [];
  if (userRole === 'faculty' || userRole === 'admin') {
    roleNavItems.push({ id: 'faculty', label: 'Faculty Desk', icon: Users, badge: 'Staff' });
  }
  if (userRole === 'admin') {
    roleNavItems.push({ id: 'admin', label: 'Admin Portal', icon: ShieldAlert, badge: 'Master' });
  }

  return (
    <>
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {openState && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:sticky top-16 left-0 z-40 h-[calc(100vh-4rem)] w-64 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-r border-slate-200/80 dark:border-slate-800/80 transition-transform duration-300 flex flex-col justify-between p-3.5 ${
          openState ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="space-y-6 overflow-y-auto pr-1 custom-scrollbar">
          
          {/* Section: Main Student Tools */}
          <div>
            <div className="px-3 mb-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Core Study Tools
            </div>
            <nav className="space-y-1 relative">
              {mainNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item.id)}
                    className={`relative w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-100'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTabPill"
                        className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-indigo-500 to-teal-600 rounded-2xl shadow-md shadow-indigo-500/20"
                        transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                      />
                    )}
                    <div className="relative z-10 flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span
                        className={`relative z-10 px-2 py-0.5 text-[10px] font-extrabold rounded-lg ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Section: Role Specific Portals */}
          {roleNavItems.length > 0 && (
            <div>
              <div className="px-3 mb-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                Staff & Management
              </div>
              <nav className="space-y-1 relative">
                {roleNavItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelect(item.id)}
                      className={`relative w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-colors ${
                        isActive
                          ? 'text-white'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-100'
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeTabPill"
                          className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl shadow-md shadow-purple-500/20"
                          transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                        />
                      )}
                      <div className="relative z-10 flex items-center gap-2.5">
                        <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                        <span>{item.label}</span>
                      </div>
                      <span className="relative z-10 px-2 py-0.5 text-[10px] font-extrabold rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-300 border border-purple-500/20">
                        {item.badge}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>
          )}

        </div>

        {/* Footer Widget: AI Quota & College Info */}
        <div className="p-3.5 bg-gradient-to-b from-slate-50 to-indigo-50/30 dark:from-slate-800/60 dark:to-slate-800/30 rounded-2xl border border-slate-200/80 dark:border-slate-800 text-xs mt-2 shadow-sm">
          <div className="flex items-center justify-between text-slate-800 dark:text-slate-200 font-extrabold mb-1.5">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-teal-500" /> AI Usage Today
            </span>
            <span className="text-[10px] text-teal-600 dark:text-teal-400 font-mono font-bold">Unlimited</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700/80 rounded-full h-1.5 mb-2 overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '40%' }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="bg-gradient-to-r from-indigo-500 via-teal-400 to-amber-400 h-1.5 rounded-full"
            />
          </div>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
            Gemini 3.6 & RAG Engine for NEC Engineering Autonomous Syllabus.
          </p>
        </div>
      </aside>
    </>
  );
};

