import React, { useState } from 'react';
import {
  Sparkles,
  FileText,
  Copy,
  Check,
  Download,
  BookOpen,
  Zap,
  HelpCircle,
  FileCheck,
  Bookmark,
  Printer
} from 'lucide-react';
import { BranchCode } from '../types';

interface AINotesGeneratorProps {
  currentBranch: BranchCode;
  currentSemester: number;
}

export const AINotesGenerator: React.FC<AINotesGeneratorProps> = ({
  currentBranch,
  currentSemester,
}) => {
  const [topic, setTopic] = useState('SQL Triggers, Views & Schema Normalization 1NF to BCNF');
  const [noteType, setNoteType] = useState('one-day-exam');
  const [branch, setBranch] = useState<BranchCode>(currentBranch);
  const [semester, setSemester] = useState<number>(currentSemester);
  const [loading, setLoading] = useState(false);
  const [generatedNotes, setGeneratedNotes] = useState<string | null>(`# One-Day Before Exam Sheet: DBMS Normalization

## 100% Guaranteed Exam Questions (10 Marks Each):
1. **Explain Functional Dependencies and Armstrong's Axioms**:
   - Reflexivity: If $Y \\subseteq X$, then $X \\rightarrow Y$.
   - Augmentation: If $X \\rightarrow Y$, then $XZ \\rightarrow YZ$.
   - Transitivity: If $X \\rightarrow Y$ and $Y \\rightarrow Z$, then $X \\rightarrow Z$.

2. **Differentiate 3NF vs BCNF with a Solved Decomposition Example**:
   - In 3NF: $X \\rightarrow Y$, $X$ is a Super Key OR $Y$ is a Prime Attribute.
   - In BCNF: $X \\rightarrow Y$, $X$ MUST be a Super Key.
   - *Exam Tip*: Every relation in BCNF is in 3NF, but not vice-versa.`);
  
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const noteTypes = [
    { id: 'one-day-exam', label: '🚨 One-Day Exam Sheet', desc: '100% Guaranteed High-Yield Exam Questions' },
    { id: 'short', label: '⚡ Short Revision Notes', desc: 'Concise 1-page summary for quick glance' },
    { id: 'long', label: '📖 Comprehensive Textbook Notes', desc: 'In-depth derivations, diagrams & code blocks' },
    { id: 'important-q', label: '❓ Important 2/5/10 Mark Qs', desc: 'Model exam question bank with answers' },
    { id: 'viva', label: '🗣️ Lab Viva Voce Questions', desc: '15 crucial viva questions for practicals' },
  ];

  const handleGenerate = async () => {
    if (!topic.trim() || loading) return;

    setLoading(true);
    setCopied(false);
    setSaved(false);

    try {
      const response = await fetch('/api/ai/notes-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          noteType,
          branch,
          semester,
        }),
      });

      const data = await response.json();
      setGeneratedNotes(data.notes || 'Notes generation failed.');
    } catch (err) {
      setGeneratedNotes('⚠️ Network error generating notes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (generatedNotes) {
      navigator.clipboard.writeText(generatedNotes);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-indigo-700 rounded-3xl p-6 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-2xl bg-white/10 backdrop-blur-md">
            <Sparkles className="w-6 h-6 text-amber-300" />
          </div>
          <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-bold border border-white/10">
            JNTUK & Autonomous Engineering Curriculum
          </span>
        </div>
        <h1 className="text-2xl font-extrabold">AI Engineering Notes Generator</h1>
        <p className="text-xs text-amber-100 mt-1 max-w-xl">
          Instantly generate Short Notes, One-Day Before Exam Cheat Sheets, Viva Questions, or 10-Mark Answer outlines tailored for {branch} Semester {semester}.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Generator Controls (1 col) */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5 h-fit">
          <h2 className="font-extrabold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            Configure Note Generator
          </h2>

          {/* Topic Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Unit / Subject Topic
            </label>
            <textarea
              rows={3}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. CPU Scheduling Algorithms (FCFS, SJF, Round Robin, Banker Algorithm)"
              className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 outline-none border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-500 resize-none"
            />
          </div>

          {/* Note Type Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Select Note Style
            </label>
            <div className="space-y-2">
              {noteTypes.map((nt) => {
                const isSelected = noteType === nt.id;
                return (
                  <div
                    key={nt.id}
                    onClick={() => setNoteType(nt.id)}
                    className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-500 ring-1 ring-amber-500'
                        : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 hover:border-amber-300'
                    }`}
                  >
                    <div className="font-bold text-xs text-slate-800 dark:text-slate-200">
                      {nt.label}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      {nt.desc}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={!topic.trim() || loading}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 disabled:opacity-50 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            {loading ? 'Generating Engineering Notes...' : 'Generate AI Notes Now'}
          </button>
        </div>

        {/* Right Column: Note Previewer & Actions (2 cols) */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col overflow-hidden">
          
          {/* Note Actions Bar */}
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-amber-500" />
              <span className="font-extrabold text-xs text-slate-800 dark:text-slate-100">
                Generated Markdown Note
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center gap-1 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>

              <button
                onClick={() => setSaved(true)}
                className="px-3 py-1.5 rounded-xl bg-amber-100 dark:bg-amber-950/80 hover:bg-amber-200 text-amber-800 dark:text-amber-200 font-bold text-xs flex items-center gap-1 transition-colors"
              >
                <Bookmark className="w-3.5 h-3.5" />
                {saved ? 'Saved in Library' : 'Save Note'}
              </button>
            </div>
          </div>

          {/* Generated Content Body */}
          <div className="p-6 overflow-y-auto space-y-4 max-h-[70vh]">
            {loading ? (
              <div className="py-20 text-center space-y-3">
                <Sparkles className="w-10 h-10 text-amber-500 animate-spin mx-auto" />
                <p className="font-bold text-xs text-slate-700 dark:text-slate-300">
                  Synthesizing {noteType} for "{topic}"...
                </p>
                <p className="text-[11px] text-slate-400">
                  Analyzing syllabus, expected exam questions & formatting markdown notes.
                </p>
              </div>
            ) : generatedNotes ? (
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 text-xs leading-relaxed text-slate-800 dark:text-slate-100 whitespace-pre-wrap font-mono">
                {generatedNotes}
              </div>
            ) : (
              <div className="py-16 text-center text-slate-400 text-xs">
                Enter a topic on the left and click "Generate AI Notes Now" to create custom notes.
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
