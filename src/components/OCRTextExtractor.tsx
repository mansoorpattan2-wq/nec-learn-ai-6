import React, { useState } from 'react';
import {
  Camera,
  Upload,
  Sparkles,
  FileText,
  Copy,
  Check,
  CheckCircle2,
  RefreshCw,
  Image as ImageIcon
} from 'lucide-react';

export const OCRTextExtractor: React.FC = () => {
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [extractedText, setExtractedText] = useState<string | null>(`# AI Extracted Lecture Note

## 3-Bullet AI Summary:
- Discusses CPU Scheduling algorithms in Operating Systems (CS402PC).
- Focuses on Round-Robin Quantum calculation and Context Switch Overhead.
- Derives Average Waiting Time formula: $AWT = \\frac{\\sum (Completion - Arrival - Burst)}{N}$.

---

## Clean Formatted Note Content:
Round Robin Scheduling is a preemptive scheduling algorithm designed for time-sharing systems.
Each process gets a small unit of CPU time called a **Time Quantum** (typically 10 to 100 milliseconds).

If time quantum is too large $\\rightarrow$ behaves like FCFS.
If time quantum is too small $\\rightarrow$ high context switch overhead.`);

  const [copied, setCopied] = useState(false);

  // Sample handwritten image trigger
  const loadSampleHandwrittenNote = () => {
    setImagePreviewUrl('https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=600');
    // Minimal valid tiny base64 JPEG for API query
    setImageBase64('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImagePreviewUrl(url);

      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        setImageBase64(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRunOcr = async () => {
    if (!imageBase64 || loading) return;

    setLoading(true);
    try {
      const response = await fetch('/api/ai/ocr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64,
          mimeType: 'image/jpeg',
        }),
      });

      const data = await response.json();
      setExtractedText(data.extractedText || 'OCR text extraction failed.');
    } catch (err) {
      setExtractedText('⚠️ Network error during OCR extraction.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (extractedText) {
      navigator.clipboard.writeText(extractedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-700 via-emerald-800 to-indigo-900 rounded-3xl p-6 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-2xl bg-white/10 backdrop-blur-md">
            <Camera className="w-6 h-6 text-emerald-300" />
          </div>
          <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-bold border border-white/10">
            Multimodal Gemini 3.6 Vision OCR
          </span>
        </div>
        <h1 className="text-2xl font-extrabold">Handwritten Notes & Whiteboard OCR Extractor</h1>
        <p className="text-xs text-teal-100 mt-1 max-w-xl">
          Upload photos of handwritten college lecture notes, faculty classroom whiteboards, or textbook pages. Gemini AI will extract text, format equations into Markdown, and generate an instant summary.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Column: Image Input & Preview */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="font-extrabold text-sm text-slate-800 dark:text-slate-100 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              Upload Photo of Handwritten Note
            </span>
            <button
              onClick={loadSampleHandwrittenNote}
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Load Sample Note
            </button>
          </h2>

          <label className="border-2 border-dashed border-emerald-200 dark:border-emerald-900 hover:border-emerald-500 rounded-2xl p-6 text-center cursor-pointer block bg-emerald-50/30 dark:bg-emerald-950/20 transition-all min-h-[220px] flex flex-col items-center justify-center">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            {imagePreviewUrl ? (
              <img
                src={imagePreviewUrl}
                alt="Handwritten Note"
                className="max-h-52 object-contain rounded-xl shadow-md"
              />
            ) : (
              <>
                <Camera className="w-10 h-10 text-emerald-500 mb-2 animate-pulse" />
                <span className="font-bold text-xs text-emerald-700 dark:text-emerald-300">
                  Click or drag photo of handwritten note
                </span>
                <span className="text-[10px] text-slate-400 mt-1">
                  Supports JPG, PNG, WEBP classroom photos
                </span>
              </>
            )}
          </label>

          <button
            onClick={handleRunOcr}
            disabled={!imageBase64 || loading}
            className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            {loading ? 'Extracting Text with Gemini AI...' : 'Run OCR Text Extraction'}
          </button>
        </div>

        {/* Right Column: Extracted Clean Markdown Output */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h2 className="font-extrabold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              Clean Extracted Markdown
            </h2>

            <button
              onClick={handleCopy}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center gap-1"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy Text'}
            </button>
          </div>

          <div className="flex-1 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-xs leading-relaxed text-slate-800 dark:text-slate-100 whitespace-pre-wrap font-mono overflow-y-auto max-h-[420px]">
            {extractedText}
          </div>
        </div>

      </div>

    </div>
  );
};
