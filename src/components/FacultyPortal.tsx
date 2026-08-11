import React, { useState } from 'react';
import {
  Upload,
  Users,
  FileText,
  Bell,
  CheckCircle2,
  TrendingUp,
  Plus,
  Send,
  BookOpen,
  ShieldCheck,
  Award,
  AlertTriangle,
  Zap,
  BarChart3
} from 'lucide-react';
import { FacultyUpload, BranchCode } from '../types';
import { mockFacultyUploads } from '../data/mockData';

export const FacultyPortal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'content' | 'passport_audit' | 'analytics'>('content');
  const [uploads, setUploads] = useState<FacultyUpload[]>(mockFacultyUploads);
  const [title, setTitle] = useState('');
  const [subjectCode, setSubjectCode] = useState('CS401PC');
  const [unitNumber, setUnitNumber] = useState(1);
  const [type, setType] = useState('note');
  const [branch, setBranch] = useState<BranchCode>('CSE');

  // Pending student skill proof endorsements
  const [pendingProofs, setPendingProofs] = useState([
    {
      id: 'p1',
      studentName: 'K. Mansoor Pattan (23JR1A0501)',
      skill: 'SQL Query Optimization',
      artifact: 'B+ Tree Indexing & 3NF Schema Benchmark Lab Experiment',
      submittedDate: 'Today',
      score: '96/100',
      status: 'Pending Endorsement',
    },
    {
      id: 'p2',
      studentName: 'A. Sai Priya (23JR1A0504)',
      skill: 'Linux Process Scheduling',
      artifact: 'Multilevel Feedback Queue Simulator in C',
      submittedDate: 'Yesterday',
      score: '92/100',
      status: 'Pending Endorsement',
    },
    {
      id: 'p3',
      studentName: 'V. Rakesh (23JR1A0512)',
      skill: 'Dynamic Programming / DAA',
      artifact: '0/1 Knapsack & Bellman-Ford Shortest Path Optimization',
      submittedDate: '2 days ago',
      score: '88/100',
      status: 'Pending Endorsement',
    },
  ]);

  const handleEndorseProof = (id: string) => {
    setPendingProofs((prev) => prev.filter((p) => p.id !== id));
    alert('Skill proof cryptographically endorsed and recorded on student Skill Passport ledger!');
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newUp: FacultyUpload = {
      id: `fup_${Date.now()}`,
      title,
      type: type as any,
      subjectCode,
      branch,
      semester: 4,
      unitNumber,
      uploadedBy: 'Dr. M. Srinivasa Rao (HOD CSE)',
      date: new Date().toISOString().split('T')[0],
      status: 'Approved',
      downloads: 0,
    };

    setUploads([newUp, ...uploads]);
    setTitle('');
    alert('Material uploaded successfully to NEC Learn AI repository!');
  };

  return (
    <div className="space-y-6">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-extrabold border border-white/10 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-purple-300" />
              Faculty & HOD Desk • Narasaraopeta Engineering College
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">Faculty Content & Skill Passport Management</h1>
          <p className="text-xs sm:text-sm text-purple-200 max-w-xl leading-relaxed">
            Publish syllabus-aligned study materials, review student demonstrated skill artifacts, and audit cohort capability readiness.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white/10 p-1.5 rounded-2xl border border-white/15">
          <button
            onClick={() => setActiveTab('content')}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all ${
              activeTab === 'content'
                ? 'bg-white text-slate-900 shadow-md'
                : 'text-purple-200 hover:text-white'
            }`}
          >
            Course Content
          </button>
          <button
            onClick={() => setActiveTab('passport_audit')}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 ${
              activeTab === 'passport_audit'
                ? 'bg-white text-slate-900 shadow-md'
                : 'text-purple-200 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
            Passport Audits ({pendingProofs.length})
          </button>
        </div>
      </div>

      {activeTab === 'content' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Upload Form (1 col) */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="font-extrabold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Upload className="w-4 h-4 text-purple-600" /> Upload Course Material
            </h2>

            <form onSubmit={handleUploadSubmit} className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Resource Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Unit 4 Transaction Concurrency 2PL Notes"
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-800 dark:text-slate-100 outline-none border border-slate-200 dark:border-slate-700"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Subject Code
                  </label>
                  <select
                    value={subjectCode}
                    onChange={(e) => setSubjectCode(e.target.value)}
                    className="w-full px-3 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-100 outline-none border border-slate-200 dark:border-slate-700"
                  >
                    <option value="CS401PC">CS401PC (DBMS)</option>
                    <option value="CS402PC">CS402PC (OS)</option>
                    <option value="CS403PC">CS403PC (DAA)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Unit Number
                  </label>
                  <select
                    value={unitNumber}
                    onChange={(e) => setUnitNumber(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-100 outline-none border border-slate-200 dark:border-slate-700"
                  >
                    {[1, 2, 3, 4, 5].map((u) => (
                      <option key={u} value={u}>Unit {u}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs shadow-md shadow-purple-500/20"
              >
                Publish Resource
              </button>
            </form>
          </div>

          {/* Uploaded Resources List (2 cols) */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="font-extrabold text-sm text-slate-800 dark:text-slate-100 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <span>Published Materials & Downloads</span>
              <span className="text-xs font-bold text-purple-600 dark:text-purple-400">
                {uploads.length} Items Total
              </span>
            </h2>

            <div className="space-y-3">
              {uploads.map((up) => (
                <div
                  key={up.id}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 uppercase">
                      {up.subjectCode} • Unit {up.unitNumber}
                    </span>
                    <h3 className="font-bold text-xs text-slate-800 dark:text-slate-100">
                      {up.title}
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Uploaded by {up.uploadedBy} on {up.date}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold block mb-1">
                      {up.status}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {up.downloads} Downloads
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {activeTab === 'passport_audit' && (
        <div className="space-y-6">
          
          {/* Cohort Skill Matrix Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-xs text-slate-400 font-bold uppercase">Cohort Average Capability</span>
              <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400">81.4%</div>
              <p className="text-[11px] text-slate-500 font-medium">CSE 2nd Year (68 Active Students)</p>
            </div>

            <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-xs text-slate-400 font-bold uppercase">Highest Mastery Subject</span>
              <div className="text-2xl font-black text-teal-600 dark:text-teal-400">DBMS & SQL (89%)</div>
              <p className="text-[11px] text-slate-500 font-medium">94% Lab Challenge Completion</p>
            </div>

            <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-xs text-slate-400 font-bold uppercase">Focus Improvement Area</span>
              <div className="text-2xl font-black text-amber-600 dark:text-amber-400">Dynamic Programming (68%)</div>
              <p className="text-[11px] text-slate-500 font-medium">18 students flagged for remedial tutorial</p>
            </div>
          </div>

          {/* Student Submissions Ledger */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-teal-500" />
                  Student Skill Proofs Awaiting Faculty Endorsement
                </h3>
                <p className="text-xs text-slate-400 font-medium">
                  Verify student lab execution proofs, coding benchmarks, and capstone contributions
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-teal-500/10 text-teal-700 dark:text-teal-300 text-xs font-black">
                {pendingProofs.length} Pending
              </span>
            </div>

            <div className="space-y-3">
              {pendingProofs.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-indigo-600 dark:text-indigo-400">
                        {item.studentName}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-teal-500/10 text-teal-700 dark:text-teal-300 text-[10px] font-extrabold">
                        {item.skill}
                      </span>
                    </div>
                    <h4 className="text-xs font-extrabold text-slate-900 dark:text-slate-100">
                      {item.artifact}
                    </h4>
                    <p className="text-[11px] text-slate-400">
                      AI Proctor Score: <strong className="text-slate-700 dark:text-slate-200">{item.score}</strong> • Submitted {item.submittedDate}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleEndorseProof(item.id)}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 hover:from-teal-500 hover:to-indigo-500 text-white font-extrabold text-xs flex items-center gap-1.5 shadow-md shadow-teal-500/20"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Endorse Credential
                    </button>
                  </div>
                </div>
              ))}

              {pendingProofs.length === 0 && (
                <div className="p-8 text-center text-xs text-slate-400 font-bold">
                  🎉 All student skill proofs are reviewed and cryptographically signed!
                </div>
              )}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
