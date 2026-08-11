import React, { useState } from 'react';
import {
  FileText,
  Upload,
  Send,
  Sparkles,
  Bot,
  Bookmark,
  CheckCircle2,
  FileCheck,
  AlertCircle,
  HelpCircle,
  ChevronRight
} from 'lucide-react';
import { Resource } from '../types';

interface ChatWithPDFProps {
  initialResource?: Resource | null;
}

export const ChatWithPDF: React.FC<ChatWithPDFProps> = ({ initialResource }) => {
  const [selectedPdfName, setSelectedPdfName] = useState<string>(
    initialResource?.title || 'JNTUK_DBMS_CS401PC_Unit3_Notes.pdf'
  );
  const [uploadedBase64, setUploadedBase64] = useState<string | null>(null);
  const [userQuery, setUserQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState<
    { sender: 'user' | 'ai'; text: string; pageCitations?: { page: number; text: string }[] }[]
  >([
    {
      sender: 'ai',
      text: `PDF Loaded: **${selectedPdfName}**. Ask me any specific question, formula verification, or concept derivation from this document!`,
      pageCitations: [{ page: 1, text: 'Document indexed successfully with Gemini RAG embeddings.' }],
    },
  ]);

  const samplePdfs = [
    { title: 'DBMS_CS401PC_Unit3_Normalization_Complete.pdf', size: '4.2 MB', pages: 28 },
    { title: 'OS_CS402PC_Unit2_CPU_Scheduling_Bankers.pdf', size: '3.1 MB', pages: 22 },
    { title: 'DAA_CS403PC_Dynamic_Programming_Greedy.pdf', size: '5.4 MB', pages: 35 },
    { title: 'ECE_DSP_EC401PC_FFT_Butterworth_Filters.pdf', size: '6.8 MB', pages: 42 },
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedPdfName(file.name);
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        setUploadedBase64(base64);
        setChatHistory([
          {
            sender: 'ai',
            text: `Successfully uploaded and indexed **${file.name}**! You can now ask questions about its content.`,
          },
        ]);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAsk = async (queryText?: string) => {
    const query = queryText || userQuery;
    if (!query.trim() || loading) return;

    setChatHistory((prev) => [...prev, { sender: 'user', text: query }]);
    if (!queryText) setUserQuery('');
    setLoading(true);

    try {
      const response = await fetch('/api/ai/chat-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileName: selectedPdfName,
          pdfBase64: uploadedBase64,
          userQuery: query,
        }),
      });

      const data = await response.json();

      setChatHistory((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: data.answer || 'Unable to answer based on PDF context.',
          pageCitations: data.citations || [{ page: 1, text: 'Page 1 & 2' }],
        },
      ]);
    } catch (err) {
      setChatHistory((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: '⚠️ Network error while querying PDF. Please try again.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-6rem)]">
      
      {/* Left Column: PDF File Manager & Selection (1 col) */}
      <div className="space-y-4 flex flex-col h-full">
        
        {/* Upload Custom PDF Box */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h2 className="font-extrabold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Upload className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            Upload PDF Textbook / Notes
          </h2>
          <label className="border-2 border-dashed border-indigo-200 dark:border-indigo-900/80 hover:border-indigo-500 rounded-2xl p-4 text-center cursor-pointer block bg-indigo-50/50 dark:bg-indigo-950/20 transition-all">
            <input
              type="file"
              accept=".pdf,.doc,.docx,.txt"
              onChange={handleFileUpload}
              className="hidden"
            />
            <FileText className="w-8 h-8 text-indigo-500 mx-auto mb-1 animate-bounce" />
            <span className="font-bold text-xs text-indigo-600 dark:text-indigo-400 block">
              Click to select PDF file
            </span>
            <span className="text-[10px] text-slate-400 block mt-0.5">
              Supports up to 25MB engineering PDFs
            </span>
          </label>
        </div>

        {/* Pre-loaded Sample College PDFs List */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex-1 space-y-3 overflow-y-auto">
          <h2 className="font-extrabold text-xs text-slate-500 uppercase tracking-wider">
            Pre-Indexed College Material
          </h2>
          <div className="space-y-2">
            {samplePdfs.map((pdf) => {
              const isSelected = selectedPdfName === pdf.title;
              return (
                <div
                  key={pdf.title}
                  onClick={() => {
                    setSelectedPdfName(pdf.title);
                    setUploadedBase64(null);
                    setChatHistory([
                      {
                        sender: 'ai',
                        text: `Loaded **${pdf.title}**. Ready for questions!`,
                      },
                    ]);
                  }}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 ring-1 ring-indigo-500'
                      : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 hover:border-indigo-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <FileText className={`w-4 h-4 ${isSelected ? 'text-indigo-600' : 'text-slate-400'}`} />
                    <div>
                      <h3 className="font-bold text-xs text-slate-800 dark:text-slate-200 line-clamp-1">
                        {pdf.title}
                      </h3>
                      <p className="text-[10px] text-slate-400">
                        {pdf.size} • {pdf.pages} Pages
                      </p>
                    </div>
                  </div>
                  {isSelected && <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />}
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Right Column: AI Chat Window with PDF Citations (2 cols) */}
      <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col overflow-hidden h-full">
        
        {/* Active PDF Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-xs text-slate-800 dark:text-slate-100 line-clamp-1">
                {selectedPdfName}
              </h2>
              <p className="text-[10px] text-slate-400">
                RAG Citation Engine • Gemini 3.6 Flash Context
              </p>
            </div>
          </div>
        </div>

        {/* Suggested PDF Questions */}
        <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex items-center gap-2 overflow-x-auto text-xs">
          <span className="text-slate-400 font-semibold shrink-0 text-[11px]">Ask Document:</span>
          <button
            onClick={() => handleAsk('What are the main topics and key definitions in this PDF?')}
            className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-500 shrink-0 text-[11px]"
          >
            📋 Main Topics Summary
          </button>
          <button
            onClick={() => handleAsk('Extract all key formulas and equations with page citations')}
            className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-500 shrink-0 text-[11px]"
          >
            📐 Key Formulas & Page Refs
          </button>
          <button
            onClick={() => handleAsk('What 10-mark exam questions can be asked from this document?')}
            className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-500 shrink-0 text-[11px]"
          >
            🎯 Expected Exam Questions
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {chatHistory.map((msg, idx) => {
            const isAi = msg.sender === 'ai';
            return (
              <div
                key={idx}
                className={`flex gap-3 max-w-2xl ${isAi ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
              >
                <div
                  className={`w-8 h-8 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                    isAi
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs'
                  }`}
                >
                  {isAi ? <Bot className="w-4 h-4" /> : 'Me'}
                </div>

                <div
                  className={`rounded-3xl p-4 shadow-sm border space-y-2 text-xs leading-relaxed ${
                    isAi
                      ? 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100'
                      : 'bg-indigo-600 text-white border-transparent'
                  }`}
                >
                  <div className="whitespace-pre-wrap font-sans">
                    {msg.text}
                  </div>

                  {msg.pageCitations && msg.pageCitations.length > 0 && (
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-700/60 flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] text-slate-400 font-semibold">Citations:</span>
                      {msg.pageCitations.map((cit, cIdx) => (
                        <span
                          key={cIdx}
                          className="px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-[10px] font-bold border border-indigo-200 dark:border-indigo-800"
                        >
                          📌 Page {cit.page}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-indigo-600 dark:text-indigo-400 p-3 bg-indigo-50 dark:bg-indigo-950/40 rounded-2xl w-max border border-indigo-200 dark:border-indigo-900">
              <Sparkles className="w-4 h-4 animate-spin" />
              <span>Analyzing PDF context & retrieving exact citations...</span>
            </div>
          )}
        </div>

        {/* Input Form */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAsk();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={userQuery}
              onChange={(e) => setUserQuery(e.target.value)}
              placeholder={`Ask any question about ${selectedPdfName}...`}
              className="flex-1 px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-800 dark:text-slate-100 outline-none border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              disabled={!userQuery.trim() || loading}
              className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-indigo-500/20 transition-all shrink-0"
            >
              <Send className="w-4 h-4" /> Ask PDF
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};
