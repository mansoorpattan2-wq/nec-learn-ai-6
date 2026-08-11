import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  FileText,
  Video,
  FileQuestion,
  FlaskConical,
  HelpCircle,
  Sparkles,
  Download,
  Search,
  ChevronRight,
  Database,
  Cpu,
  Code2,
  Activity,
  Zap,
  Bookmark,
  CheckCircle2,
  Bot
} from 'lucide-react';
import { Subject, Resource, BranchCode } from '../types';

interface SubjectsExplorerProps {
  subjects: Subject[];
  resources: Resource[];
  currentBranch: BranchCode;
  currentSemester: number;
  onOpenChatPdfWithResource?: (res: Resource) => void;
  onAskAiTutor?: (prompt: string) => void;
}

export const SubjectsExplorer: React.FC<SubjectsExplorerProps> = ({
  subjects,
  resources,
  currentBranch,
  currentSemester,
  onOpenChatPdfWithResource,
  onAskAiTutor,
}) => {
  const [selectedSemester, setSelectedSemester] = useState<number>(currentSemester);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(subjects[0]?.id || '');
  const [activeUnitNumber, setActiveUnitNumber] = useState<number>(1);
  const [activeResourceFilter, setActiveResourceFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Note Reader Modal
  const [readingResource, setReadingResource] = useState<Resource | null>(null);
  const [aiNoteSummary, setAiNoteSummary] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);

  // Icon mapper
  const getSubjectIcon = (iconName: string) => {
    switch (iconName) {
      case 'Database': return <Database className="w-5 h-5 text-indigo-500" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-blue-500" />;
      case 'Code2': return <Code2 className="w-5 h-5 text-purple-500" />;
      case 'Activity': return <Activity className="w-5 h-5 text-emerald-500" />;
      case 'Zap': return <Zap className="w-5 h-5 text-amber-500" />;
      default: return <BookOpen className="w-5 h-5 text-indigo-500" />;
    }
  };

  const filteredSubjects = subjects.filter(
    (s) => s.branch === currentBranch && s.semester === selectedSemester
  );

  const selectedSubject = subjects.find((s) => s.id === selectedSubjectId) || filteredSubjects[0] || subjects[0];

  const subjectResources = resources.filter(
    (r) => r.subjectId === selectedSubject?.id && r.unitNumber === activeUnitNumber
  );

  const finalResources = subjectResources.filter((r) => {
    if (activeResourceFilter !== 'all' && r.type !== activeResourceFilter) return false;
    if (searchQuery.trim() && !r.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const handleGenerateSummary = async (res: Resource) => {
    setIsSummarizing(true);
    try {
      const response = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Provide a 4-bullet executive summary and 3 key exam formulas/takeaways for this engineering study note:\n\n${res.textContent || res.title}`,
          mode: 'simplify'
        })
      });
      const data = await response.json();
      setAiNoteSummary(data.answer || 'Summary generated successfully.');
    } catch (err) {
      setAiNoteSummary('Failed to summarize note automatically.');
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="space-y-6"
    >
      
      {/* Header & Semester Selector Bar */}
      <div className="m3-card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2.5">
              <div className="p-2 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <BookOpen className="w-6 h-6" />
              </div>
              Engineering Curriculum Explorer
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
              Select Semester & Subject to access unit notes, question papers, videos & AI summaries.
            </p>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full custom-scrollbar">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
              <button
                key={sem}
                onClick={() => setSelectedSemester(sem)}
                className={`px-3.5 py-2 rounded-2xl text-xs font-extrabold transition-all shrink-0 ${
                  selectedSemester === sem
                    ? 'bg-gradient-to-r from-indigo-600 to-teal-600 text-white shadow-md shadow-indigo-500/20'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                Sem {sem}
              </button>
            ))}
          </div>
        </div>

        {/* Subjects Horizontal Grid for Selected Semester */}
        {filteredSubjects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            {filteredSubjects.map((sub) => {
              const isSelected = selectedSubject?.id === sub.id;
              return (
                <motion.div
                  key={sub.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setSelectedSubjectId(sub.id);
                    setActiveUnitNumber(1);
                  }}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-indigo-500/10 dark:bg-indigo-950/60 border-indigo-500 ring-2 ring-indigo-500/30 shadow-md'
                      : 'bg-slate-50/80 dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center shadow-sm">
                      {getSubjectIcon(sub.iconName)}
                    </div>
                    <div>
                      <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                        {sub.code} • {sub.credits} Credits
                      </span>
                      <h3 className="font-extrabold text-xs text-slate-900 dark:text-slate-100 line-clamp-1">
                        {sub.name}
                      </h3>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 ${isSelected ? 'text-indigo-600' : 'text-slate-400'}`} />
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="p-6 text-center text-xs text-slate-400 font-medium">
            No subjects pre-loaded for {currentBranch} Semester {selectedSemester}. Showing all available subjects below.
          </div>
        )}
      </div>

      {/* Selected Subject Units & Resource Section */}
      {selectedSubject && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Units Navigation Column (1 col) */}
          <div className="space-y-3">
            <div className="m3-card p-5 space-y-3">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-2">
                <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                  {selectedSubject.code}
                </span>
                <h2 className="font-extrabold text-sm text-slate-900 dark:text-slate-100">
                  Syllabus Units
                </h2>
              </div>

              <div className="space-y-1.5">
                {selectedSubject.units.map((unit) => {
                  const isActive = activeUnitNumber === unit.unitNumber;
                  return (
                    <button
                      key={unit.unitNumber}
                      onClick={() => setActiveUnitNumber(unit.unitNumber)}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-indigo-600 to-teal-600 text-white shadow-md shadow-indigo-500/20 border-transparent'
                          : 'bg-slate-50/80 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 border-slate-200/80 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-extrabold">
                        <span>Unit {unit.unitNumber}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-lg ${isActive ? 'bg-white/20 text-white' : 'bg-slate-200/80 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}`}>
                          {unit.topics.length} Topics
                        </span>
                      </div>
                      <p className={`text-[11px] mt-1 line-clamp-1 font-medium ${isActive ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'}`}>
                        {unit.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Unit Content & Resources Column (3 cols) */}
          <div className="lg:col-span-3 space-y-5">
            
            {/* Active Unit Header Card */}
            <div className="m3-card p-6 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-extrabold text-xs border border-indigo-500/20">
                    Unit {activeUnitNumber} Overview
                  </span>
                  <h2 className="text-lg font-black text-slate-900 dark:text-slate-100 mt-2">
                    {selectedSubject.units[activeUnitNumber - 1]?.title || `Unit ${activeUnitNumber}`}
                  </h2>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onAskAiTutor && onAskAiTutor(`Explain ${selectedSubject.name} Unit ${activeUnitNumber} - ${selectedSubject.units[activeUnitNumber - 1]?.title}`)}
                  className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-teal-600 text-white font-extrabold text-xs flex items-center gap-2 shadow-md shadow-indigo-500/20 self-start sm:self-auto"
                >
                  <Sparkles className="w-4 h-4" /> Explain Unit with AI
                </motion.button>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                {selectedSubject.units[activeUnitNumber - 1]?.description}
              </p>

              {/* Topics Pills */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {selectedSubject.units[activeUnitNumber - 1]?.topics.map((top, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold border border-slate-200 dark:border-slate-700"
                  >
                    • {top}
                  </span>
                ))}
              </div>
            </div>

            {/* Resource Type Filter Tabs & Search */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 m3-card p-4">
              
              <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 custom-scrollbar">
                {[
                  { id: 'all', label: 'All Resources' },
                  { id: 'note', label: 'Lecture Notes' },
                  { id: 'pdf', label: 'PDFs' },
                  { id: 'previous_paper', label: 'Question Papers' },
                  { id: 'lab_manual', label: 'Lab Manuals' },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setActiveResourceFilter(f.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-colors ${
                      activeResourceFilter === f.id
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-48">
                <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter unit material..."
                  className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-800 dark:text-slate-100 outline-none border border-slate-200 dark:border-slate-700"
                />
              </div>

            </div>

            {/* Resources List */}
            <div className="space-y-3">
              {finalResources.length > 0 ? (
                finalResources.map((res) => (
                  <motion.div
                    key={res.id}
                    whileHover={{ y: -2 }}
                    className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-indigo-500/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 uppercase tracking-wider">
                          {res.type.replace('_', ' ')}
                        </span>
                        {res.isAiGenerated && (
                          <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold bg-amber-500/10 text-amber-700 dark:text-amber-300 flex items-center gap-1 border border-amber-500/20">
                            <Sparkles className="w-3 h-3" /> AI Generated Notes
                          </span>
                        )}
                        <span className="text-[11px] text-slate-400 font-semibold">{res.date}</span>
                      </div>

                      <h3 className="font-extrabold text-sm text-slate-900 dark:text-slate-100">
                        {res.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 font-medium">
                        {res.description}
                      </p>
                      <p className="text-[11px] text-slate-400 font-semibold pt-1">
                        By {res.author} • {res.fileSize || 'Text Note'} • {res.downloadsCount} Downloads
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          setReadingResource(res);
                          setAiNoteSummary(null);
                        }}
                        className="px-4 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-extrabold text-xs flex items-center gap-1.5 transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5 text-indigo-500" /> Read
                      </button>

                      <button
                        onClick={() => onOpenChatPdfWithResource && onOpenChatPdfWithResource(res)}
                        className="px-4 py-2 rounded-2xl bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-extrabold text-xs flex items-center gap-1.5 border border-indigo-500/20 transition-colors"
                      >
                        <Bot className="w-3.5 h-3.5" /> Chat with PDF
                      </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
                  <FileText className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                    No resources match this filter for Unit {activeUnitNumber}.
                  </p>
                  <p className="text-[11px] text-slate-400 font-medium mt-1">
                    Use AI Notes Generator to generate instant notes for this unit!
                  </p>
                </div>
              )}
            </div>

          </div>

        </div>
      )}

      {/* Note Reader Modal */}
      <AnimatePresence>
        {readingResource && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-slate-900 rounded-[28px] max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
            >
              
              {/* Modal Header */}
              <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-slate-800/50">
                <div>
                  <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                    {readingResource.subjectCode} • Unit {readingResource.unitNumber}
                  </span>
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-slate-100">
                    {readingResource.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleGenerateSummary(readingResource)}
                    disabled={isSummarizing}
                    className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs flex items-center gap-1.5 shadow-sm"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    {isSummarizing ? 'Summarizing...' : 'AI Summary'}
                  </button>
                  <button
                    onClick={() => setReadingResource(null)}
                    className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-extrabold"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto space-y-4 text-xs leading-relaxed text-slate-700 dark:text-slate-300 font-medium custom-scrollbar">
                
                {/* AI Generated Executive Summary Box */}
                {aiNoteSummary && (
                  <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-900 dark:text-amber-200 space-y-2">
                    <div className="font-extrabold text-xs flex items-center gap-1.5 text-amber-700 dark:text-amber-300">
                      <Sparkles className="w-4 h-4" /> AI Key Takeaways Summary
                    </div>
                    <div className="whitespace-pre-wrap font-sans text-xs font-semibold">
                      {aiNoteSummary}
                    </div>
                  </div>
                )}

                {/* Main Content */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 font-mono text-xs whitespace-pre-wrap">
                  {readingResource.textContent || readingResource.description}
                </div>

              </div>

              {/* Modal Footer */}
              <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-semibold">
                  Author: {readingResource.author}
                </span>
                <button
                  onClick={() => {
                    onOpenChatPdfWithResource && onOpenChatPdfWithResource(readingResource);
                    setReadingResource(null);
                  }}
                  className="px-4 py-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-teal-600 text-white font-extrabold flex items-center gap-2 shadow-md shadow-indigo-500/20"
                >
                  <Bot className="w-4 h-4" /> Ask AI Questions on this Note
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </motion.div>
  );
};

