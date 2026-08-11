import React, { useState } from 'react';
import {
  TrendingUp,
  Award,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Calculator,
  Percent,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { AttendanceRecord, CGPACourse } from '../types';
import { mockAttendanceRecords, mockCGPACourses } from '../data/mockData';

export const AttendanceAndCGPA: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'attendance' | 'cgpa'>('attendance');
  
  // Attendance State
  const [attendanceList, setAttendanceList] = useState<AttendanceRecord[]>(mockAttendanceRecords);
  const [newSubName, setNewSubName] = useState('');
  const [newSubTotal, setNewSubTotal] = useState(40);
  const [newSubAttended, setNewSubAttended] = useState(32);

  // CGPA State
  const [cgpaList, setCgpaList] = useState<CGPACourse[]>(mockCGPACourses);
  const [targetCgpa, setTargetCgpa] = useState<number>(8.5);

  const gradePointsMap: Record<string, number> = {
    'O': 10,
    'S': 10,
    'A+': 9,
    'A': 8,
    'B': 7,
    'C': 6,
    'D': 5,
    'F': 0,
  };

  // Compute overall attendance
  const totalClassesSum = attendanceList.reduce((acc, curr) => acc + curr.totalClasses, 0);
  const attendedClassesSum = attendanceList.reduce((acc, curr) => acc + curr.attendedClasses, 0);
  const overallPercentage = totalClassesSum > 0 ? (attendedClassesSum / totalClassesSum) * 100 : 0;

  // Compute SGPA
  const totalCredits = cgpaList.reduce((acc, c) => acc + c.credits, 0);
  const totalWeightedPoints = cgpaList.reduce((acc, c) => acc + c.credits * (gradePointsMap[c.grade] || 0), 0);
  const calculatedSgpa = totalCredits > 0 ? totalWeightedPoints / totalCredits : 0;

  const handleAddSubjectAttendance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubName.trim()) return;

    const newRec: AttendanceRecord = {
      id: `att_${Date.now()}`,
      subjectId: `sbj_custom_${Date.now()}`,
      subjectName: newSubName,
      subjectCode: 'GEN401',
      totalClasses: Number(newSubTotal),
      attendedClasses: Number(newSubAttended),
      targetPercentage: 75,
    };

    setAttendanceList([...attendanceList, newRec]);
    setNewSubName('');
  };

  return (
    <div className="space-y-6">
      
      {/* Top Toggle Switch */}
      <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveSubTab('attendance')}
            className={`px-4 py-2 rounded-2xl font-bold text-xs flex items-center gap-2 transition-all ${
              activeSubTab === 'attendance'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <TrendingUp className="w-4 h-4" /> Subject Attendance & Safe Bunk
          </button>
          <button
            onClick={() => setActiveSubTab('cgpa')}
            className={`px-4 py-2 rounded-2xl font-bold text-xs flex items-center gap-2 transition-all ${
              activeSubTab === 'cgpa'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <Calculator className="w-4 h-4" /> SGPA & CGPA Calculator
          </button>
        </div>

        <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
          Target Cutoff: 75% JNTUK Rules
        </span>
      </div>

      {/* SUB-TAB 1: ATTENDANCE & SAFE BUNK CALCULATOR */}
      {activeSubTab === 'attendance' && (
        <div className="space-y-6">
          
          {/* Overall Percentage Overview Banner */}
          <div className="bg-gradient-to-r from-indigo-900 via-blue-900 to-slate-900 rounded-3xl p-6 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-indigo-200">
                Semester 4 Overall Attendance
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight">
                {overallPercentage.toFixed(1)}%
              </h1>
              <p className="text-xs text-slate-300">
                {attendedClassesSum} / {totalClassesSum} Total Classes Attended
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-center min-w-[220px]">
              {overallPercentage >= 75 ? (
                <div className="space-y-1">
                  <span className="text-emerald-400 font-extrabold text-sm flex items-center justify-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Safe Attendance!
                  </span>
                  <p className="text-[11px] text-slate-300">
                    You meet the mandatory 75% exam hall ticket eligibility.
                  </p>
                </div>
              ) : (
                <div className="space-y-1">
                  <span className="text-rose-400 font-extrabold text-sm flex items-center justify-center gap-1">
                    <AlertTriangle className="w-4 h-4" /> Low Attendance Warning!
                  </span>
                  <p className="text-[11px] text-slate-300">
                    Attend upcoming classes to reach the 75% cutoff.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Subject Attendance Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {attendanceList.map((rec) => {
              const currentPct = (rec.attendedClasses / rec.totalClasses) * 100;
              const isSafe = currentPct >= rec.targetPercentage;

              // Calculate Bunk or Needed
              // Bunk: attended / (total + x) >= 0.75 -> x = floor(attended / 0.75 - total)
              const maxBunk = Math.floor(rec.attendedClasses / 0.75 - rec.totalClasses);
              // Needed: (attended + x) / (total + x) >= 0.75 -> x = ceil(0.75 * total - attended) / 0.25
              const classesNeeded = Math.max(0, Math.ceil((0.75 * rec.totalClasses - rec.attendedClasses) / 0.25));

              return (
                <div
                  key={rec.id}
                  className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase">
                        {rec.subjectCode}
                      </span>
                      <h3 className="font-bold text-sm text-slate-800 dark:text-slate-100">
                        {rec.subjectName}
                      </h3>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                        isSafe
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                      }`}
                    >
                      {currentPct.toFixed(1)}%
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-2 rounded-full ${isSafe ? 'bg-emerald-500' : 'bg-rose-500'}`}
                      style={{ width: `${Math.min(100, currentPct)}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-1">
                    <span>
                      Attended: <strong className="text-slate-800 dark:text-slate-200">{rec.attendedClasses}</strong> / {rec.totalClasses}
                    </span>

                    {isSafe ? (
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        🎉 Safe to bunk {maxBunk > 0 ? maxBunk : 0} classes!
                      </span>
                    ) : (
                      <span className="font-bold text-rose-600 dark:text-rose-400">
                        🚨 Must attend next {classesNeeded} classes!
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* SUB-TAB 2: SGPA & CGPA CALCULATOR */}
      {activeSubTab === 'cgpa' && (
        <div className="space-y-6">
          
          {/* SGPA Banner */}
          <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 rounded-3xl p-6 text-white shadow-xl flex items-center justify-between">
            <div className="space-y-1">
              <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-purple-200">
                Semester 4 SGPA
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight">
                {calculatedSgpa.toFixed(2)} / 10.0
              </h1>
              <p className="text-xs text-slate-300">
                Total Credits: {totalCredits}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md text-center min-w-[200px]">
              <span className="text-xs font-bold text-amber-300 block">Grade Classification</span>
              <span className="text-lg font-extrabold text-white">
                {calculatedSgpa >= 9.0 ? 'First Class Distinction' : calculatedSgpa >= 8.0 ? 'First Class' : 'Second Class'}
              </span>
            </div>
          </div>

          {/* Courses & Grades Table */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="font-bold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-indigo-600" /> Course Grade Configuration
            </h2>

            <div className="space-y-2">
              {cgpaList.map((course, idx) => (
                <div
                  key={course.id}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-4 text-xs"
                >
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-100 block">
                      {course.subjectName}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      Credits: {course.credits}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 font-medium">Grade:</span>
                    <select
                      value={course.grade}
                      onChange={(e) => {
                        const updated = [...cgpaList];
                        updated[idx].grade = e.target.value as any;
                        setCgpaList(updated);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-700 font-bold text-slate-800 dark:text-slate-100 outline-none border border-slate-200 dark:border-slate-600"
                    >
                      {['O', 'S', 'A+', 'A', 'B', 'C', 'D', 'F'].map((g) => (
                        <option key={g} value={g}>{g} ({gradePointsMap[g]} pts)</option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
