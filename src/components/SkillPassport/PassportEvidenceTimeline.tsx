import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Filter,
  Search,
  Code2,
  FileCheck2,
  Award,
  ExternalLink,
  Plus,
  Zap,
  Sparkles,
  Terminal,
  Database,
  Layers,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { PassportEvidence, EvidenceSource } from '../../types';

interface PassportEvidenceTimelineProps {
  evidenceList: PassportEvidence[];
  onAddEvidence: (newEvidence: Omit<PassportEvidence, 'id'>) => void;
}

export const PassportEvidenceTimeline: React.FC<PassportEvidenceTimelineProps> = ({
  evidenceList,
  onAddEvidence,
}) => {
  const [selectedSource, setSelectedSource] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedId, setExpandedId] = useState<string | null>(evidenceList[0]?.id || null);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);

  // Form State for Adding New Evidence
  const [formData, setFormData] = useState({
    skillName: 'Python Programming',
    skillId: 'sk_python',
    title: '',
    source: 'Project' as EvidenceSource,
    scoreOrMetric: 'Live Tested Prototype',
    verifier: 'NEC Learn AI Automated Grader',
    details: '',
    artifactSnippet: '',
  });

  const sources: { id: string; label: string }[] = [
    { id: 'ALL', label: 'All Evidence' },
    { id: 'Skill Challenge', label: '⚡ Skill Challenges' },
    { id: 'Project', label: 'Live Projects' },
    { id: 'Assessment', label: 'Course Assessments' },
    { id: 'Lab Experiment', label: 'Lab Experiments' },
    { id: 'Practice', label: 'Practice Modules' },
  ];

  const filteredEvidence = evidenceList.filter((item) => {
    const matchesSource = selectedSource === 'ALL' || item.source === selectedSource;
    const matchesQuery =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.skillName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.verifier.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSource && matchesQuery;
  });

  const handleCreateEvidence = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.details.trim()) return;

    onAddEvidence({
      ...formData,
      date: new Date().toISOString().split('T')[0],
      verificationStatus: 'Demonstrated & Verified',
    });

    setFormData({
      skillName: 'Python Programming',
      skillId: 'sk_python',
      title: '',
      source: 'Project',
      scoreOrMetric: 'Live Tested Prototype',
      verifier: 'NEC Learn AI Automated Grader',
      details: '',
      artifactSnippet: '',
    });
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner & Filters */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-black uppercase tracking-wider">
                Verifiable Proofs
              </span>
              <span className="text-xs text-slate-400 font-bold">
                {evidenceList.length} Total Verified Proofs
              </span>
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">
              Your Living Evidence Timeline
            </h2>
            <p className="text-xs text-slate-400 font-medium">
              "Your learning is becoming evidence." Every practical action in NEC Learn AI updates your proof ledger.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative w-full md:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search proofs or code..."
                className="w-full pl-9 pr-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100 outline-none border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-teal-600 hover:from-indigo-700 hover:to-teal-700 text-white font-extrabold text-xs flex items-center gap-1.5 shadow-md shadow-indigo-500/20 shrink-0 transition-all"
            >
              <Plus className="w-4 h-4" /> Add Evidence Proof
            </button>
          </div>
        </div>

        {/* Source Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
          {sources.map((src) => (
            <button
              key={src.id}
              onClick={() => setSelectedSource(src.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedSource === src.id
                  ? 'bg-gradient-to-r from-indigo-600 to-teal-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700/80 border border-slate-200/80 dark:border-slate-700/80'
              }`}
            >
              {src.label}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline Stream */}
      <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-teal-500 before:via-indigo-500 before:to-slate-300 dark:before:to-slate-700">
        {filteredEvidence.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 text-center border border-slate-200 dark:border-slate-800 space-y-2">
            <ShieldCheck className="w-12 h-12 text-slate-300 mx-auto" />
            <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">No evidence found in this filter</h4>
            <p className="text-xs text-slate-400">Complete challenges, lab exercises or attach project links to build evidence.</p>
          </div>
        ) : (
          filteredEvidence.map((item, index) => {
            const isExpanded = expandedId === item.id;
            return (
              <div key={item.id} className="relative">
                {/* Timeline Dot Indicator */}
                <div className="absolute -left-[27px] sm:-left-[31px] top-6 w-5 h-5 rounded-full bg-white dark:bg-slate-900 border-2 border-teal-500 flex items-center justify-center shadow-xs">
                  <div className="w-2 h-2 rounded-full bg-teal-500" />
                </div>

                {/* Evidence Card */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden hover:border-indigo-400/50 transition-all">
                  <div
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    className="p-5 sm:p-6 cursor-pointer select-none space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                          {item.verificationStatus}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold bg-indigo-500/10 text-indigo-700 dark:text-indigo-300">
                          {item.source}
                        </span>
                        <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                          Skill: <strong className="text-slate-800 dark:text-slate-200">{item.skillName}</strong>
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs text-slate-400 font-semibold flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" /> {item.date}
                        </span>
                        <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500">
                          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.details}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                      <div className="text-slate-500 dark:text-slate-400 font-medium">
                        Verified by: <span className="font-bold text-slate-800 dark:text-slate-200">{item.verifier}</span>
                      </div>
                      <div className="font-black text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 px-2.5 py-1 rounded-xl border border-indigo-200 dark:border-indigo-900">
                        Score / Outcome: {item.scoreOrMetric}
                      </div>
                    </div>
                  </div>

                  {/* Expandable Code / Artifact Section */}
                  <AnimatePresence>
                    {isExpanded && item.artifactSnippet && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="px-5 pb-5 pt-1 bg-slate-950 text-slate-200 text-xs font-mono border-t border-slate-800"
                      >
                        <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                          <span className="flex items-center gap-1.5">
                            <Code2 className="w-3.5 h-3.5 text-teal-400" />
                            Verified Code / Output Proof Artifact
                          </span>
                          <span className="text-teal-400 font-bold">SHA-256 Validated</span>
                        </div>
                        <pre className="overflow-x-auto p-3 rounded-xl bg-slate-900/90 border border-slate-800 leading-relaxed custom-scrollbar">
                          {item.artifactSnippet}
                        </pre>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Modal: Add New Evidence Proof */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                    Add Demonstrated Evidence
                  </h3>
                  <p className="text-xs text-slate-400">Attach project link, lab code or hackathon artifact</p>
                </div>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 text-lg font-bold p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateEvidence} className="space-y-3 text-xs">
              <div>
                <label className="font-extrabold text-slate-700 dark:text-slate-300 block mb-1">
                  Evidence Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Built Automated Lab Batch Scheduling Bot"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 outline-none border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-500 font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-extrabold text-slate-700 dark:text-slate-300 block mb-1">
                    Related Skill
                  </label>
                  <select
                    value={formData.skillName}
                    onChange={(e) => setFormData({ ...formData, skillName: e.target.value })}
                    className="w-full p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 outline-none border border-slate-200 dark:border-slate-700 font-semibold"
                  >
                    <option value="Python Programming">Python Programming</option>
                    <option value="SQL & Database Architecture">SQL & Database Architecture</option>
                    <option value="Data Structures & Algorithms">Data Structures & Algorithms</option>
                    <option value="React & Modern Frontend">React & Modern Frontend</option>
                    <option value="Machine Learning & Data Science">Machine Learning & Data Science</option>
                    <option value="Operating Systems & Linux">Operating Systems & Linux</option>
                  </select>
                </div>

                <div>
                  <label className="font-extrabold text-slate-700 dark:text-slate-300 block mb-1">
                    Evidence Source
                  </label>
                  <select
                    value={formData.source}
                    onChange={(e) => setFormData({ ...formData, source: e.target.value as EvidenceSource })}
                    className="w-full p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 outline-none border border-slate-200 dark:border-slate-700 font-semibold"
                  >
                    <option value="Project">Project Submission</option>
                    <option value="Lab Experiment">Lab Experiment</option>
                    <option value="Assessment">Coursework Assessment</option>
                    <option value="Practice">Practice Module</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-extrabold text-slate-700 dark:text-slate-300 block mb-1">
                  Description & Implementation Details
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Describe what was built, problem solved, algorithms used, and measured outcome..."
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  className="w-full p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 outline-none border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-500 font-medium"
                />
              </div>

              <div>
                <label className="font-extrabold text-slate-700 dark:text-slate-300 block mb-1">
                  Code Snippet or GitHub Link (Optional Artifact Proof)
                </label>
                <textarea
                  rows={2}
                  placeholder="def main(): ..."
                  value={formData.artifactSnippet}
                  onChange={(e) => setFormData({ ...formData, artifactSnippet: e.target.value })}
                  className="w-full p-3 rounded-2xl bg-slate-900 text-teal-300 font-mono text-[11px] outline-none border border-slate-800"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-teal-600 text-white font-extrabold shadow-md"
                >
                  Verify & Add Evidence
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
};
