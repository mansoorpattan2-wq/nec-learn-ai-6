import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Compass,
  Sparkles,
  Sliders,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  Zap,
  Layers,
  Cpu,
  Database,
  Code2,
  Globe,
  Award
} from 'lucide-react';

interface PassportDiscoverPotentialProps {
  onSelectCareerTrack: (careerName: string) => void;
}

export const PassportDiscoverPotential: React.FC<PassportDiscoverPotentialProps> = ({
  onSelectCareerTrack,
}) => {
  // Interactive Simulation Sliders
  const [skillsVector, setSkillsVector] = useState({
    python: 82,
    sql: 85,
    dsa: 78,
    web: 81,
    ml: 68,
    os: 84,
  });

  const handleSliderChange = (skillKey: keyof typeof skillsVector, value: number) => {
    setSkillsVector((prev) => ({ ...prev, [skillKey]: value }));
  };

  // Dynamic career alignment calculations based on simulated capability vector
  const simDataAnalyst = Math.min(99, Math.round((skillsVector.sql * 0.45 + skillsVector.python * 0.35 + skillsVector.ml * 0.2)));
  const simSDE = Math.min(99, Math.round((skillsVector.dsa * 0.35 + skillsVector.os * 0.25 + skillsVector.web * 0.25 + skillsVector.sql * 0.15)));
  const simMLEngineer = Math.min(99, Math.round((skillsVector.ml * 0.45 + skillsVector.python * 0.35 + skillsVector.dsa * 0.2)));
  const simCloudDevOps = Math.min(99, Math.round((skillsVector.os * 0.4 + skillsVector.web * 0.3 + skillsVector.python * 0.3)));
  const simFintech = Math.min(99, Math.round((skillsVector.sql * 0.35 + skillsVector.dsa * 0.35 + skillsVector.python * 0.3)));

  const horizonRoles = [
    {
      title: 'Full-Stack Data App Architect',
      score: Math.round((simDataAnalyst + simSDE) / 2),
      combo: 'SQL + Python + React + Express',
      description: 'Design and ship data-dense internal tools, real-time analytics platforms, and AI dashboards.',
      demand: 'High across enterprise SaaS & analytics startups',
    },
    {
      title: 'FinTech Algorithmic Systems Engineer',
      score: simFintech,
      combo: 'DSA + SQL Transactions + Python',
      description: 'Build low-latency financial transaction pipelines, ledger integrity verifiers, and risk models.',
      demand: 'Surging demand in Mumbai, Hyderabad, Bangalore FinTech hubs',
    },
    {
      title: 'Autonomous Systems & Edge AI Developer',
      score: Math.round((simMLEngineer + simCloudDevOps) / 2),
      combo: 'OS / Linux + Machine Learning + Python',
      description: 'Optimize AI models to run efficiently on resource-constrained embedded systems and cloud nodes.',
      demand: 'Rapid expansion in IoT, Robotics & Aerospace',
    },
  ];

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-teal-950 via-slate-900 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white border border-teal-800/40 shadow-xl space-y-4">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-extrabold border border-teal-400/30 flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-teal-400" /> Career Horizon Explorer
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-xs font-bold text-slate-300">
            Interactive Capability Simulator
          </span>
        </div>

        <div className="space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Discover Your Multidimensional Career Horizons
          </h2>
          <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
            Simulate how enhancing individual demonstrated skills unlocks emerging high-leverage engineering roles.
          </p>
        </div>
      </div>

      {/* Interactive Sliders & Real-Time Alignment Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left 6 Cols: Capability Sliders */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-indigo-500" />
                Adjust Simulated Capability Levels
              </h3>
              <p className="text-xs text-slate-400 font-medium">
                Move sliders to simulate upcoming certifications or project completions
              </p>
            </div>
            <button
              onClick={() =>
                setSkillsVector({ python: 82, sql: 85, dsa: 78, web: 81, ml: 68, os: 84 })
              }
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Reset to Current
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                <span className="flex items-center gap-1.5"><Code2 className="w-3.5 h-3.5 text-indigo-500" /> Python Programming</span>
                <span className="text-indigo-600 dark:text-indigo-400 font-black">{skillsVector.python}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="100"
                value={skillsVector.python}
                onChange={(e) => handleSliderChange('python', Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                <span className="flex items-center gap-1.5"><Database className="w-3.5 h-3.5 text-teal-500" /> SQL & Database Architecture</span>
                <span className="text-teal-600 dark:text-teal-400 font-black">{skillsVector.sql}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="100"
                value={skillsVector.sql}
                onChange={(e) => handleSliderChange('sql', Number(e.target.value))}
                className="w-full accent-teal-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                <span className="flex items-center gap-1.5"><Cpu className="w-3.5 h-3.5 text-amber-500" /> Data Structures & Algorithms</span>
                <span className="text-amber-600 dark:text-amber-400 font-black">{skillsVector.dsa}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="100"
                value={skillsVector.dsa}
                onChange={(e) => handleSliderChange('dsa', Number(e.target.value))}
                className="w-full accent-amber-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                <span className="flex items-center gap-1.5"><Globe className="w-3.5 h-3.5 text-blue-500" /> React & Modern Frontend</span>
                <span className="text-blue-600 dark:text-blue-400 font-black">{skillsVector.web}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="100"
                value={skillsVector.web}
                onChange={(e) => handleSliderChange('web', Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                <span className="flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5 text-purple-500" /> Machine Learning & Data Science</span>
                <span className="text-purple-600 dark:text-purple-400 font-black">{skillsVector.ml}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="100"
                value={skillsVector.ml}
                onChange={(e) => handleSliderChange('ml', Number(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Right 6 Cols: Live Simulated Career Alignment Output */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                Simulated Career Twin Response
              </h3>
              <p className="text-xs text-slate-400 font-medium">
                Live recalculation based on your simulated skill levels
              </p>
            </div>

            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-slate-100">Data Analyst & BI Specialist</h4>
                  <span className="text-[10px] text-slate-400">Targeting SQL + Python + ML</span>
                </div>
                <span className="text-base font-black text-teal-600 dark:text-teal-400">{simDataAnalyst}%</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-slate-100">Software Development Engineer (SDE)</h4>
                  <span className="text-[10px] text-slate-400">Targeting DSA + OS + React</span>
                </div>
                <span className="text-base font-black text-indigo-600 dark:text-indigo-400">{simSDE}%</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-slate-100">Machine Learning & AI Engineer</h4>
                  <span className="text-[10px] text-slate-400">Targeting ML + Python + Math</span>
                </div>
                <span className="text-base font-black text-purple-600 dark:text-purple-400">{simMLEngineer}%</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-slate-100">Cloud & DevOps Infrastructure</h4>
                  <span className="text-[10px] text-slate-400">Targeting OS + Linux + Backend</span>
                </div>
                <span className="text-base font-black text-emerald-600 dark:text-emerald-400">{simCloudDevOps}%</span>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-900 text-xs text-teal-800 dark:text-teal-300 font-medium">
            ✨ Proving a Level 3 in Machine Learning increases AI Engineer alignment by <strong>+18%</strong>!
          </div>
        </div>

      </div>

      {/* Multidimensional Horizon Pathways */}
      <div className="space-y-4">
        <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-500" />
          Emerging Interdisciplinary Opportunities for Your Profile
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {horizonRoles.map((role, idx) => (
            <div
              key={idx}
              className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-3 hover:border-indigo-400 transition-all"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-[10px] font-extrabold">
                    {role.combo}
                  </span>
                  <span className="text-sm font-black text-indigo-600 dark:text-indigo-400">
                    {role.score}%
                  </span>
                </div>

                <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                  {role.title}
                </h4>

                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                  {role.description}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 font-medium">
                {role.demand}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
