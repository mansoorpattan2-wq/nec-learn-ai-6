import React from 'react';
import {
  ShieldAlert,
  Users,
  Database,
  Cpu,
  Activity,
  HardDrive,
  Settings,
  CheckCircle2
} from 'lucide-react';
import { mockAdminStats } from '../data/mockData';

export const AdminPortal: React.FC = () => {
  const stats = mockAdminStats;

  return (
    <div className="space-y-6">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-2xl bg-white/10 backdrop-blur-md">
            <ShieldAlert className="w-6 h-6 text-cyan-400" />
          </div>
          <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-bold border border-white/10">
            System Administration & Control Center
          </span>
        </div>
        <h1 className="text-2xl font-extrabold">NEC Learn AI Admin Desk</h1>
        <p className="text-xs text-slate-300 mt-1 max-w-xl">
          Manage system users, monitor Gemini 3.6 API queries, vector storage consumption, and campus permissions.
        </p>
      </div>

      {/* Admin Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-indigo-600 dark:text-indigo-400">
            <Users className="w-5 h-5" />
            <span className="text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950 px-2 py-0.5 rounded">
              Active Users
            </span>
          </div>
          <div className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">
            {stats.totalStudents + stats.totalFaculty}
          </div>
          <p className="text-xs text-slate-400">
            {stats.totalStudents} Students • {stats.totalFaculty} Faculty
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-cyan-500">
            <Cpu className="w-5 h-5" />
            <span className="text-[10px] font-bold bg-cyan-50 dark:bg-cyan-950 px-2 py-0.5 rounded">
              AI Server
            </span>
          </div>
          <div className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">
            {stats.aiQueriesToday.toLocaleString()}
          </div>
          <p className="text-xs text-slate-400">
            Gemini AI Queries Processed Today
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-amber-500">
            <HardDrive className="w-5 h-5" />
            <span className="text-[10px] font-bold bg-amber-50 dark:bg-amber-950 px-2 py-0.5 rounded">
              Vector Database
            </span>
          </div>
          <div className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">
            {stats.storageUsedGB} GB
          </div>
          <p className="text-xs text-slate-400">
            {stats.storageUsedGB} / {stats.storageLimitGB} GB Cloud Storage
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-emerald-500">
            <Activity className="w-5 h-5" />
            <span className="text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded">
              Uptime
            </span>
          </div>
          <div className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">
            {stats.systemHealthPercent}%
          </div>
          <p className="text-xs text-slate-400">
            Cloud Run Production System Operational
          </p>
        </div>

      </div>

      {/* Admin Management System Settings Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h2 className="font-extrabold text-sm text-slate-800 dark:text-slate-100 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Settings className="w-4 h-4 text-indigo-600" /> System Configurations & Permissions
          </span>
          <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> All Services Operational
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2">
            <h3 className="font-bold text-slate-800 dark:text-slate-100">Google Gemini API Gateway</h3>
            <p className="text-slate-500 dark:text-slate-400">Model: gemini-3.6-flash • Server-Side Proxy Active</p>
            <div className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400">Rate Limit: 100 Req/min per student</div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2">
            <h3 className="font-bold text-slate-800 dark:text-slate-100">Database Schema & Auth Rules</h3>
            <p className="text-slate-500 dark:text-slate-400">PostgreSQL / Supabase Schema • Normalized Structure</p>
            <div className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">Encryption: AES-256 Enabled</div>
          </div>
        </div>
      </div>

    </div>
  );
};
