import React, { useState } from 'react';
import { UserRole } from '../types';
import {
  BookOpen,
  ArrowRight,
  GraduationCap,
  Users,
  Play,
  Plus,
  Search,
  Calculator,
  Award,
} from 'lucide-react';

interface RoleHubProps {
  onSelectRole: (role: UserRole, options?: { openCreateClass?: boolean; quickSample?: boolean }) => void;
  userSignedIn?: boolean;
  userRole?: 'student' | 'teacher' | 'parent';
  isJambCandidate?: boolean;
}

const SAMPLE_QUESTIONS = [
  {
    track: 'Science · Physics (JAMB 2024)',
    question: 'A 2 kg mass accelerates from rest at 3 m/s² for 4 s. What is its kinetic energy at t = 4 s?',
    options: ['48 J', '72 J', '144 J', '288 J'],
    correctIndex: 2,
    explanation:
      'Final velocity v = u + at = 0 + 3 × 4 = 12 m/s. Kinetic Energy KE = ½mv² = 0.5 × 2 × 12² = 144 J.',
  },
  {
    track: 'Core · Use of English (JAMB 2023)',
    question: 'Choose the sentence that answers the emphatic stress: "THE PRINCIPAL commended the punctual student."',
    options: [
      'Did the principal punish the punctual student?',
      'Did the vice-principal commend the punctual student?',
      'Did the principal commend the lazy student?',
      'Did the principal commend the punctual teacher?',
    ],
    correctIndex: 1,
    explanation:
      'Emphatic stress falls on "THE PRINCIPAL". The matching question must contradict only that stressed actor ("vice-principal").',
  },
  {
    track: 'Commercial · Economics (JAMB 2022)',
    question: 'If a 10% rise in price causes quantity demanded to fall by 20%, the Price Elasticity of Demand (PED) is:',
    options: ['0.5 (Inelastic)', '1.0 (Unitary)', '2.0 (Elastic)', '0.0 (Perfectly Inelastic)'],
    correctIndex: 2,
    explanation: 'PED = |%ΔQd / %ΔP| = 20% / 10% = 2.0 (> 1, Elastic demand).',
  },
];

export const RoleHub: React.FC<RoleHubProps> = ({
  onSelectRole,
  userSignedIn = false,
  isJambCandidate = false,
}) => {
  const [sampleIndex, setSampleIndex] = useState(0);
  const [samplePicked, setSamplePicked] = useState<number | null>(null);

  const activeSample = SAMPLE_QUESTIONS[sampleIndex];

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16">
      {/* 1. HERO SPLIT BAND */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
          <div className="space-y-4">
            <p className="text-xs sm:text-sm font-semibold text-[#2F6FE0] dark:text-blue-400">
              Nigerian NERDC Curriculum · JAMB 2000–2025 · Offline Ready
            </p>
            <h1 className="font-sora font-extrabold text-4xl sm:text-5xl text-[#0B1D3A] dark:text-white leading-[1.12] tracking-tight text-balance">
              Learn. Grow. Achieve.
            </h1>
            <p className="text-base text-[#4C5A75] dark:text-slate-300 leading-relaxed max-w-xl">
              Try a 60-second lesson or JAMB UTME question before signing up. Built for fast loading across Nigeria and global networks with transparent explanations and teacher oversight.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onSelectRole('free_preview')}
              className="bg-[#0B1D3A] dark:bg-blue-600 hover:bg-[#132C54] dark:hover:bg-blue-500 text-white font-sora font-bold text-sm px-6 py-3 rounded-xl transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4 text-amber-300" />
              <span>Try Free 60s Lesson</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectRole('register')}
              className="bg-white dark:bg-slate-900 border border-[#D8DFEA] dark:border-slate-700 hover:border-[#0B1D3A] dark:hover:border-slate-500 text-[#0B1D3A] dark:text-white font-sora font-semibold text-sm px-5 py-3 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              Create Account
            </button>

            <button
              type="button"
              onClick={() => onSelectRole('login')}
              className="text-sm font-sora font-semibold text-[#4C5A75] dark:text-slate-300 hover:text-[#0B1D3A] dark:hover:text-white px-2 py-3 transition-colors cursor-pointer whitespace-nowrap"
            >
              Sign In
            </button>
          </div>
        </div>

        {/* Interactive 60-Second Sample Card */}
        <div className="lg:col-span-6 bg-[#0B1D3A] text-slate-100 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-5 shadow-lg">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-amber-300">
                60-Second Sample Question
              </span>
              <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-900/70">
                {['Science', 'English', 'Commercial'].map((label, idx) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      setSampleIndex(idx);
                      setSamplePicked(null);
                    }}
                    className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      sampleIndex === idx
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="text-xs text-slate-300 font-mono">{activeSample.track}</div>
            <p className="font-sora font-semibold text-base text-white leading-snug">
              {activeSample.question}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {activeSample.options.map((opt, idx) => {
                const answered = samplePicked !== null;
                const isPicked = samplePicked === idx;
                const isCorrect = idx === activeSample.correctIndex;
                let cls = 'bg-white/5 border-white/15 text-slate-100 hover:bg-white/15';
                if (answered && isCorrect) {
                  cls = 'bg-emerald-600/90 border-emerald-400 text-white font-semibold';
                } else if (answered && isPicked && !isCorrect) {
                  cls = 'bg-rose-600/80 border-rose-400 text-white';
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSamplePicked(idx)}
                    className={`text-left px-3.5 py-2.5 rounded-xl border text-xs transition-colors cursor-pointer ${cls}`}
                  >
                    <span className="font-mono font-bold mr-1.5">{String.fromCharCode(65 + idx)}.</span>
                    {opt}
                  </button>
                );
              })}
            </div>

            {samplePicked !== null && (
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-blue-400/30 text-xs text-slate-100 space-y-1">
                <div className="font-semibold text-amber-300">
                  {samplePicked === activeSample.correctIndex ? 'Correct — Worked Solution' : 'Worked Solution'}
                </div>
                <p className="leading-relaxed text-slate-200">{activeSample.explanation}</p>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
            <span className="text-xs text-slate-300">
              No sign-up required for the preview.
            </span>
            <button
              type="button"
              onClick={() => onSelectRole('free_preview')}
              className="text-xs font-sora font-bold text-amber-300 hover:text-amber-200 flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Open Full Preview</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. ROLE PORTALS (3 Equal-Height Columns) */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-[#D8DFEA] dark:border-slate-800">
          <div>
            <h2 className="font-sora font-bold text-2xl sm:text-3xl text-[#0B1D3A] dark:text-white tracking-tight">
              Choose Your Portal
            </h2>
            <p className="text-sm text-[#4C5A75] dark:text-slate-300 mt-1">
              Each registered role opens its own dedicated workspace arranged by class level and department.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Students */}
          <div className="bg-white dark:bg-slate-900 border border-[#D8DFEA] dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="font-sora font-bold text-lg text-[#0B1D3A] dark:text-white">
                Students
              </h3>
              <p className="text-sm text-[#4C5A75] dark:text-slate-300 leading-relaxed">
                Access JSS 1–3 subjects, SSS Science, Arts &amp; Commercial departments, or the dedicated JAMB candidate dashboard.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectRole('student')}
              className="w-full bg-[#0B1D3A] hover:bg-[#132C54] dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-sora font-semibold text-sm py-2.5 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Open Student Portal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Teachers */}
          <div className="bg-white dark:bg-slate-900 border border-[#D8DFEA] dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-sora font-bold text-lg text-[#0B1D3A] dark:text-white">
                Teachers &amp; Schools
              </h3>
              <p className="text-sm text-[#4C5A75] dark:text-slate-300 leading-relaxed">
                Review student records by class level, host live interactive 1-on-1 classrooms, assign classworks, and monitor progress.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectRole('teacher', { openCreateClass: true })}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-sora font-semibold text-sm py-2.5 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Open Teacher Portal</span>
            </button>
          </div>

          {/* Parents */}
          <div className="bg-white dark:bg-slate-900 border border-[#D8DFEA] dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-sora font-bold text-lg text-[#0B1D3A] dark:text-white">
                Parents &amp; Guardians
              </h3>
              <p className="text-sm text-[#4C5A75] dark:text-slate-300 leading-relaxed">
                Track your child&apos;s academic performance, attendance, completed assignments, and stay connected with educators.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectRole('parent')}
              className="w-full bg-amber-500 hover:bg-amber-600 text-[#0B1D3A] font-sora font-bold text-sm py-2.5 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Open Parent Portal</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. FEATURED LEARNING & EXAM PROGRAMS */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-[#D8DFEA] dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <Award className="w-4 h-4" />
              <span>NERDC &amp; UTME Preparation</span>
            </div>
            <h3 className="font-sora font-bold text-xl text-[#0B1D3A] dark:text-white">
              CBT Examinations &amp; JAMB Center
            </h3>
            <p className="text-sm text-[#4C5A75] dark:text-slate-300 leading-relaxed">
              Practice timed CBT exams matched automatically to your class level via Registration ID. Registered JAMB candidates unlock the full 2000–2025 TestDriller archive across Science, Arts &amp; Humanities, and Commercial subjects.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onSelectRole('cbt')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-sora font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>Enter CBT Exams</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            {(!userSignedIn || isJambCandidate) && (
              <button
                type="button"
                onClick={() => onSelectRole('jamb_driller')}
                className="border border-[#D8DFEA] dark:border-slate-700 hover:border-[#0B1D3A] dark:hover:border-slate-500 text-[#0B1D3A] dark:text-white font-sora font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors cursor-pointer"
              >
                Open JAMB Driller
              </button>
            )}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-[#D8DFEA] dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-400">
              <Calculator className="w-4 h-4" />
              <span>Interactive Curriculum Studio</span>
            </div>
            <h3 className="font-sora font-bold text-xl text-[#0B1D3A] dark:text-white">
              JSS2 Second Term Mathematics
            </h3>
            <p className="text-sm text-[#4C5A75] dark:text-slate-300 leading-relaxed">
              Step-by-step interactive course slides, worked examples, classworks, and assignments covering the full Nigerian JSS2 Mathematics second term syllabus — ready for online and offline study.
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => onSelectRole('jss2_math')}
              className="bg-[#0B1D3A] dark:bg-slate-800 hover:bg-[#132C54] dark:hover:bg-slate-700 text-white font-sora font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>Launch JSS2 Math Studio</span>
              <ArrowRight className="w-4 h-4 text-amber-300" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. QUIET KEY HIGHLIGHTS STRIP */}
      <section className="border-t border-[#D8DFEA] dark:border-slate-800 pt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-1.5">
          <h4 className="font-sora font-bold text-sm text-[#0B1D3A] dark:text-white">
            Offline Mode for Registered Users
          </h4>
          <p className="text-xs sm:text-sm text-[#4C5A75] dark:text-slate-400 leading-relaxed">
            Install the app on any phone or computer and continue studying when your connection is weak or unavailable.
          </p>
        </div>
        <div className="space-y-1.5">
          <h4 className="font-sora font-bold text-sm text-[#0B1D3A] dark:text-white">
            Step-by-Step Explanations
          </h4>
          <p className="text-xs sm:text-sm text-[#4C5A75] dark:text-slate-400 leading-relaxed">
            Every worked solution clearly breaks down the reasoning so students learn concepts instead of memorizing letters.
          </p>
        </div>
        <div className="space-y-1.5">
          <h4 className="font-sora font-bold text-sm text-[#0B1D3A] dark:text-white">
            Private &amp; Role-Secured Accounts
          </h4>
          <p className="text-xs sm:text-sm text-[#4C5A75] dark:text-slate-400 leading-relaxed">
            Registered profiles stay strictly protected for administrators, while each user accesses only their assigned role dashboard.
          </p>
        </div>
      </section>
    </div>
  );
};
