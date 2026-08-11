import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Sparkles, Cpu, BookOpen } from 'lucide-react';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2200);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-white overflow-hidden select-none"
    >
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl animate-ai-pulse" />
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-teal-500/15 rounded-full blur-3xl animate-float" />
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl" />

      {/* Center Logo Icon */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative mb-8"
      >
        <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-teal-400 p-0.5 shadow-2xl shadow-indigo-500/30 flex items-center justify-center">
          <div className="w-full h-full bg-slate-900/90 backdrop-blur-md rounded-[22px] flex items-center justify-center relative overflow-hidden">
            <GraduationCap className="w-12 h-12 text-teal-400 relative z-10" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 opacity-20 bg-[radial-gradient(#818cf8_1px,transparent_1px)] [background-size:12px_12px]"
            />
          </div>
        </div>

        {/* Floating Sparkles Badge */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 300 }}
          className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 flex items-center justify-center shadow-lg"
        >
          <Sparkles className="w-4 h-4 fill-slate-950" />
        </motion.div>
      </motion.div>

      {/* App Title & Subtitle */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="text-center px-6 max-w-sm"
      >
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold tracking-wider uppercase mb-3">
          <Cpu className="w-3.5 h-3.5 text-teal-400" />
          R23 Autonomous Engine
        </div>
        <h1 className="text-3xl font-black tracking-tight text-white mb-2">
          NEC <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-teal-300 to-amber-300">Learn AI</span>
        </h1>
        <p className="text-slate-400 text-sm font-medium">
          Narasaraopeta Engineering College
        </p>
      </motion.div>

      {/* Progress Bar & Footer */}
      <motion.div
        initial={{ opacity: 0, width: 0 }}
        animate={{ opacity: 1, width: '160px' }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="mt-10 h-1.5 bg-slate-800 rounded-full overflow-hidden"
      >
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '0%' }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          className="h-full bg-gradient-to-r from-indigo-500 via-teal-400 to-amber-400 rounded-full"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-8 flex items-center gap-2 text-xs text-slate-500 font-medium"
      >
        <BookOpen className="w-3.5 h-3.5" />
        <span>Powered by Gemini & Autonomous AI</span>
      </motion.div>
    </motion.div>
  );
};
