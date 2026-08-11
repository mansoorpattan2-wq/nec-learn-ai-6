import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bot,
  Send,
  Sparkles,
  Volume2,
  Copy,
  Check,
  Languages,
  Code,
  Lightbulb,
  Cpu,
  RefreshCw,
  HelpCircle,
  FileCode,
  Mic,
  MicOff
} from 'lucide-react';
import { ChatMessage } from '../types';

interface AITutorProps {
  initialPrompt?: string;
  initialMode?: string;
}

export const AITutor: React.FC<AITutorProps> = ({
  initialPrompt = '',
  initialMode = 'standard',
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg_001',
      sender: 'ai',
      text: `Hello! I am **NEC Learn AI Tutor** — your personal engineering professor powered by Google Gemini 3.6 Flash.

How can I help you today? You can ask me to:
- 💡 **Explain complex concepts** like *OSI Model, Java Inheritance, B-Trees, DSP FFT*
- 👶 **Explain like I'm 10** with easy real-life analogies
- 📊 **Draw ASCII diagrams & flowcharts**
- 🧮 **Solve step-by-step math or DBMS/OS problems**
- 🎯 **Provide top interview questions for IT companies**`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [input, setInput] = useState(initialPrompt);
  const [mode, setMode] = useState<string>(initialMode);
  const [language, setLanguage] = useState<'english' | 'telugu'>('english');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialPrompt) {
      handleSend(initialPrompt);
    }
  }, [initialPrompt]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (textToSend?: string) => {
    const promptText = textToSend || input;
    if (!promptText.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      text: promptText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mode,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: promptText,
          mode,
          language,
        }),
      });

      const data = await response.json();

      const aiMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        text: data.answer || 'Sorry, I could not process your request.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          sender: 'ai',
          text: '⚠️ Network connection issue. Please make sure server is active and try again.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSpeak = async (msgId: string, text: string) => {
    if (isSpeaking === msgId) {
      window.speechSynthesis.cancel();
      setIsSpeaking(null);
      return;
    }

    setIsSpeaking(msgId);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text.replace(/[*#_`]/g, ''));
      utterance.rate = 1.0;
      utterance.onend = () => setIsSpeaking(null);
      utterance.onerror = () => setIsSpeaking(null);
      window.speechSynthesis.speak(utterance);
    } else {
      setIsSpeaking(null);
    }
  };

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser tab.');
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = language === 'telugu' ? 'te-IN' : 'en-US';

    if (isListening) {
      recognition.stop();
      setIsListening(false);
      return;
    }

    setIsListening(true);
    recognition.start();

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
  };

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col bg-white dark:bg-slate-900 rounded-[28px] border border-slate-200/80 dark:border-slate-800 shadow-lg shadow-slate-200/30 dark:shadow-none overflow-hidden">
      
      {/* Header Bar */}
      <div className="p-4 border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/60 backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-teal-500 p-0.5 shadow-md flex items-center justify-center">
            <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
              <Bot className="w-5 h-5 text-teal-400" />
            </div>
          </div>
          <div>
            <h2 className="font-extrabold text-sm text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
              NEC AI Tutor Suite
              <span className="px-2 py-0.5 rounded-md bg-teal-500/10 text-teal-600 dark:text-teal-400 text-[10px] font-extrabold">Gemini 3.6</span>
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
              Interactive Engineering Professor • Autonomous R23 Syllabus
            </p>
          </div>
        </div>

        {/* Controls: Mode Selector & Language Switcher */}
        <div className="flex items-center gap-2">
          
          {/* Language Toggle */}
          <button
            onClick={() => setLanguage(language === 'english' ? 'telugu' : 'english')}
            className="px-3 py-1.5 rounded-xl bg-slate-200/80 dark:bg-slate-700/80 text-slate-800 dark:text-slate-200 font-extrabold text-xs flex items-center gap-1.5 border border-slate-300 dark:border-slate-600 hover:bg-slate-300 transition-colors shadow-sm"
          >
            <Languages className="w-3.5 h-3.5 text-indigo-500" />
            <span>{language === 'english' ? 'English' : 'తెలుగు'}</span>
          </button>

          {/* Mode Chips */}
          <div className="hidden sm:flex items-center gap-1 bg-slate-200/80 dark:bg-slate-700/60 p-1 rounded-2xl border border-slate-300/60 dark:border-slate-600/60">
            {[
              { id: 'standard', label: 'Standard', icon: Lightbulb },
              { id: 'simplify', label: 'ELI10', icon: HelpCircle },
              { id: 'diagram', label: 'Diagrams', icon: Code },
              { id: 'solve', label: 'Solve', icon: Cpu },
              { id: 'interview', label: 'Interview', icon: FileCode },
            ].map((m) => {
              const Icon = m.icon;
              const isActive = mode === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  className={`px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 to-teal-600 text-white shadow-md'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>

        </div>
      </div>

      {/* Preset Quick Chips Bar */}
      <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex items-center gap-2 overflow-x-auto text-xs">
        <span className="text-slate-400 font-extrabold shrink-0 text-[11px]">Popular Prompts:</span>
        <button
          onClick={() => handleSend('Explain OSI model in detail with diagrams')}
          className="px-3 py-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-500 shrink-0 text-xs font-semibold shadow-sm transition-all"
        >
          🌐 Explain OSI Model
        </button>
        <button
          onClick={() => handleSend('Teach me Java inheritance with code examples')}
          className="px-3 py-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-500 shrink-0 text-xs font-semibold shadow-sm transition-all"
        >
          ☕ Java Inheritance
        </button>
        <button
          onClick={() => handleSend('Solve this DBMS normalization problem step by step')}
          className="px-3 py-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-500 shrink-0 text-xs font-semibold shadow-sm transition-all"
        >
          🧮 Solve DBMS Question
        </button>
        <button
          onClick={() => handleSend('Explain CPU scheduling algorithms like I am 10 years old')}
          className="px-3 py-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-500 shrink-0 text-xs font-semibold shadow-sm transition-all"
        >
          👶 Explain Like I'm 10
        </button>
      </div>

      {/* Messages Chat Area */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 custom-scrollbar">
        {messages.map((msg) => {
          const isAi = msg.sender === 'ai';
          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className={`flex gap-3 max-w-3xl ${isAi ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
            >
              {/* Avatar */}
              <div
                className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 shadow-md ${
                  isAi
                    ? 'bg-gradient-to-tr from-indigo-600 via-indigo-500 to-teal-500 text-white'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-extrabold text-xs'
                }`}
              >
                {isAi ? <Bot className="w-4 h-4" /> : 'Me'}
              </div>

              {/* Message Box */}
              <div
                className={`rounded-[22px] p-4.5 shadow-sm border space-y-2 text-xs leading-relaxed ${
                  isAi
                    ? 'bg-slate-50 dark:bg-slate-800/90 border-slate-200/80 dark:border-slate-700/80 text-slate-900 dark:text-slate-100'
                    : 'bg-gradient-to-r from-indigo-600 to-teal-600 text-white border-transparent shadow-indigo-500/15'
                }`}
              >
                {/* Text Content */}
                <div className="whitespace-pre-wrap font-sans font-medium text-xs sm:text-sm">
                  {msg.text}
                </div>

                {/* Footer Controls for AI responses */}
                {isAi && (
                  <div className="flex items-center justify-between pt-2 border-t border-slate-200/80 dark:border-slate-700/60 text-[10px] text-slate-400 font-semibold">
                    <span>{msg.timestamp}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleSpeak(msg.id, msg.text)}
                        className={`p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors ${
                          isSpeaking === msg.id ? 'text-indigo-600 font-bold' : ''
                        }`}
                        title="Read aloud"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleCopy(msg.id, msg.text)}
                        className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                        title="Copy answer"
                      >
                        {copiedId === msg.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}

        {loading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 max-w-md mr-auto"
          >
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-r from-indigo-600 to-teal-600 text-white flex items-center justify-center animate-pulse shadow-md">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 font-bold flex items-center gap-2.5 shadow-sm">
              <RefreshCw className="w-4 h-4 animate-spin text-teal-500" />
              <span>Generating response with Gemini 3.6 Flash...</span>
            </div>
          </motion.div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Input Chat Box */}
      <div className="p-4 border-t border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <button
            type="button"
            onClick={handleVoiceInput}
            className={`p-3 rounded-2xl border transition-all ${
              isListening
                ? 'bg-rose-500 text-white border-rose-600 animate-pulse'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-200'
            }`}
            title="Voice Speech Input"
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask a question in ${language === 'english' ? 'English' : 'Telugu'}... (e.g. Explain DBMS Normalization, Solve OS Page Faults)`}
            className="flex-1 px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800/80 text-xs font-semibold text-slate-800 dark:text-slate-100 outline-none border border-slate-200 dark:border-slate-700/80 focus:ring-2 focus:ring-indigo-500 shadow-inner"
          />

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={!input.trim() || loading}
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-teal-600 hover:from-indigo-700 hover:to-teal-700 disabled:opacity-50 text-white font-extrabold text-xs flex items-center gap-2 shadow-md shadow-indigo-500/20 transition-all shrink-0"
          >
            <Send className="w-4 h-4" /> Send
          </motion.button>
        </form>
      </div>

    </div>
  );
};

