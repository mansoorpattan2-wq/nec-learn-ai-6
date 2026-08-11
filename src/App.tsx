import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { SubjectsExplorer } from './components/SubjectsExplorer';
import { AITutor } from './components/AITutor';
import { ChatWithPDF } from './components/ChatWithPDF';
import { AINotesGenerator } from './components/AINotesGenerator';
import { QuizAndFlashcards } from './components/QuizAndFlashcards';
import { OCRTextExtractor } from './components/OCRTextExtractor';
import { AttendanceAndCGPA } from './components/AttendanceAndCGPA';
import { FacultyPortal } from './components/FacultyPortal';
import { AdminPortal } from './components/AdminPortal';
import { GamificationAndAnalytics } from './components/GamificationAndAnalytics';
import { ThemeSelectorModal } from './components/ThemeSelectorModal';
import { SkillPassportHub } from './components/SkillPassport/SkillPassportHub';

import { BranchCode, UserProfile, Resource } from './types';
import { mockCurrentUser, mockSubjects, mockResources, mockAnnouncements } from './data/mockData';

export default function App() {
  const [user, setUser] = useState<UserProfile>(mockCurrentUser);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [currentBranch, setCurrentBranch] = useState<BranchCode>(user.branch);
  const [currentSemester, setCurrentSemester] = useState<number>(user.semester);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [isThemeModalOpen, setIsThemeModalOpen] = useState<boolean>(true);

  // Theme state with localStorage persistence
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    if (saved !== null) {
      return saved === 'dark';
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Visual Aesthetic Style state (Glassmorphism, Professional, Cyber, Minimal)
  const [aestheticStyle, setAestheticStyle] = useState<string>(() => {
    return localStorage.getItem('aesthetic_style') || 'glass';
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    document.documentElement.classList.remove('theme-glass', 'theme-professional', 'theme-cyber', 'theme-minimal');
    document.documentElement.classList.add(`theme-${aestheticStyle}`);
    localStorage.setItem('aesthetic_style', aestheticStyle);
  }, [aestheticStyle]);

  // Cross-component intent state
  const [tutorInitialPrompt, setTutorInitialPrompt] = useState<string>('');
  const [pdfInitialResource, setPdfInitialResource] = useState<Resource | null>(null);

  // Earn XP handler
  const handleEarnXp = (xpEarned: number, coinsEarned: number) => {
    setUser((prev) => {
      const newXp = prev.xpPoints + xpEarned;
      const newCoins = prev.coins + coinsEarned;
      const newLevel = Math.floor(newXp / 1000) + 1;
      return {
        ...prev,
        xpPoints: newXp,
        coins: newCoins,
        level: newLevel,
      };
    });
  };

  // Nav actions
  const handleAskAiTutor = (prompt: string) => {
    setTutorInitialPrompt(prompt);
    setActiveTab('tutor');
  };

  const handleOpenChatPdfWithResource = (res: Resource) => {
    setPdfInitialResource(res);
    setActiveTab('chat_pdf');
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans flex flex-col antialiased selection:bg-indigo-500 selection:text-white">
      
      {/* Top Header Bar */}
      <Header
        user={user}
        setUser={setUser}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        currentBranch={currentBranch}
        currentSemester={currentSemester}
        onBranchChange={(b) => {
          setCurrentBranch(b);
          setUser((prev) => ({ ...prev, branch: b }));
        }}
        onSemesterChange={(s) => {
          setCurrentSemester(s);
          setUser((prev) => ({ ...prev, semester: s }));
        }}
        onOpenThemeModal={() => setIsThemeModalOpen(true)}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Main Body Layout with Navigation Sidebar */}
      <div className="flex flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 gap-6">
        
        {/* Navigation Sidebar Component */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          userRole={user.role}
          isOpen={isSidebarOpen}
          isMobileOpen={isSidebarOpen}
          setIsMobileOpen={setIsSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        {/* Dynamic View Tab Content Container */}
        <main className="flex-1 min-w-0">
          {activeTab === 'dashboard' && (
            <Dashboard
              user={user}
              announcements={mockAnnouncements}
              recentResources={mockResources}
              currentBranch={currentBranch}
              currentSemester={currentSemester}
              setActiveTab={setActiveTab}
              onNavigate={setActiveTab}
              onAskAiQuick={handleAskAiTutor}
              onAskAiTutor={handleAskAiTutor}
            />
          )}

          {(activeTab === 'skill_passport' || activeTab === 'passport') && (
            <SkillPassportHub
              onEarnXp={handleEarnXp}
              onAskAiTutor={handleAskAiTutor}
            />
          )}

          {activeTab === 'subjects' && (
            <SubjectsExplorer
              subjects={mockSubjects}
              resources={mockResources}
              currentBranch={currentBranch}
              currentSemester={currentSemester}
              onOpenChatPdfWithResource={handleOpenChatPdfWithResource}
              onAskAiTutor={handleAskAiTutor}
            />
          )}

          {activeTab === 'tutor' && (
            <AITutor initialPrompt={tutorInitialPrompt} />
          )}

          {(activeTab === 'chat_pdf' || activeTab === 'chat-pdf') && (
            <ChatWithPDF initialResource={pdfInitialResource} />
          )}

          {(activeTab === 'notes_gen' || activeTab === 'notes-gen') && (
            <AINotesGenerator
              currentBranch={currentBranch}
              currentSemester={currentSemester}
            />
          )}

          {activeTab === 'quiz' && (
            <QuizAndFlashcards onEarnXp={handleEarnXp} />
          )}

          {activeTab === 'ocr' && (
            <OCRTextExtractor />
          )}

          {(activeTab === 'attendance_cgpa' || activeTab === 'attendance') && (
            <AttendanceAndCGPA />
          )}

          {activeTab === 'faculty' && (
            <FacultyPortal />
          )}

          {activeTab === 'admin' && (
            <AdminPortal />
          )}

          {activeTab === 'leaderboard' && (
            <GamificationAndAnalytics user={user} />
          )}
        </main>

      </div>

      {/* Theme & Workspace Selector Modal */}
      <ThemeSelectorModal
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        aestheticStyle={aestheticStyle}
        setAestheticStyle={setAestheticStyle}
        user={user}
        setUser={setUser}
        currentBranch={currentBranch}
        onBranchChange={(b) => {
          setCurrentBranch(b);
          setUser((prev) => ({ ...prev, branch: b }));
        }}
        currentSemester={currentSemester}
        onSemesterChange={(s) => {
          setCurrentSemester(s);
          setUser((prev) => ({ ...prev, semester: s }));
        }}
      />

    </div>
  );
}
