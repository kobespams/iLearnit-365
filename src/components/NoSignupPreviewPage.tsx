import React, { useState, useEffect } from 'react';
import {
  Play,
  Clock,
  CheckCircle2,
  UserPlus,
  KeyRound,
  BookOpen,
  Award,
  Sparkles,
  Bot,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  Lock,
  Wifi,
  RefreshCw,
} from 'lucide-react';
import { UserRole } from '../types';

interface NoSignupPreviewPageProps {
  onNavigateRole: (role: UserRole) => void;
}

interface QuickQuestion {
  id: string;
  track: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  aiMethodology: string;
  teacherReviewer: string;
}

const JSS2_MINI_LESSON_QUIZ: QuickQuestion[] = [
  {
    id: 'jss2-prev-1',
    track: 'JSS2 Mathematics (Week 1) · Simple Equations',
    question: 'Solve the linear equation: 3x - 7 = 14.',
    options: ['x = 5', 'x = 7', 'x = 21', 'x = 3'],
    correctIndex: 1,
    explanation: 'Add 7 to both sides: 3x = 14 + 7 = 21. Divide both sides by 3: x = 21 / 3 = 7.',
    aiMethodology: 'Balanced inverse-operation solver verified against JSS2 Second Term Week 1 NERDC notes.',
    teacherReviewer: 'Dr. Folashade Adeleke (Senior Mathematics Faculty)',
  },
  {
    id: 'jss2-prev-2',
    track: 'JSS2 Mathematics (Week 2) · Linear Inequalities',
    question: 'Solve for x: -2x < 10. Remember the negative sign rule!',
    options: ['x < -5', 'x > -5', 'x > 5', 'x < 5'],
    correctIndex: 1,
    explanation: 'When dividing both sides of an inequality by a negative number (-2), the inequality sign reverses: x > 10 / (-2) = -5.',
    aiMethodology: 'Applies negative-multiplier sign reversal rule with open-circle (○) boundary validation.',
    teacherReviewer: 'Dr. Folashade Adeleke (Senior Mathematics Faculty)',
  },
];

const JAMB_UTME_SAMPLES: QuickQuestion[] = [
  {
    id: 'jamb-prev-eng',
    track: 'JAMB Use of English · Emphatic Stress (2023)',
    question: 'Choose the question answered by: "THE PRINCIPAL commended the punctual student."',
    options: [
      'Did the principal punish the punctual student?',
      'Did the vice-principal commend the punctual student?',
      'Did the principal commend the lazy student?',
      'Did the principal commend the punctual teacher?',
    ],
    correctIndex: 1,
    explanation: 'Capitalized "THE PRINCIPAL" carries emphatic stress, so the contrast question replaces only the actor with "vice-principal".',
    aiMethodology: 'Matched prosodic stress locus against NERDC/UTME Use of English Test of Orals key.',
    teacherReviewer: 'Mrs. Clara Thorne-Peters (Academic Dean)',
  },
  {
    id: 'jamb-prev-sci',
    track: 'JAMB Science · Physics (2024)',
    question: 'A 2 kg mass accelerates from rest at 3 m/s² for 4 s. Find its kinetic energy at t = 4 s.',
    options: ['48 J', '72 J', '144 J', '288 J'],
    correctIndex: 2,
    explanation: 'v = u + at = 0 + (3)(4) = 12 m/s. Kinetic Energy KE = ½mv² = 0.5 × 2 × 12² = 144 Joules.',
    aiMethodology: 'Kinematic velocity derivation v = u + at substituted into KE = ½mv².',
    teacherReviewer: 'Prof. Kalu Ndubuisi (STEM Lead)',
  },
  {
    id: 'jamb-prev-comm',
    track: 'JAMB Commercial · Economics (2022)',
    question: 'If a 10% rise in price causes quantity demanded to fall by 20%, Price Elasticity of Demand is:',
    options: ['0.5 (Inelastic)', '1.0 (Unitary)', '2.0 (Elastic)', '0.0 (Zero)'],
    correctIndex: 2,
    explanation: 'PED = |%ΔQd / %ΔP| = 20% / 10% = 2.0 (> 1, Elastic demand).',
    aiMethodology: 'Price elasticity percentage quotient verified against Commercial UTME scheme.',
    teacherReviewer: 'Dr. Folashade Adeleke (Quantitative Desk)',
  },
  {
    id: 'jamb-prev-art',
    track: 'JAMB Arts · Government (2021)',
    question: 'Which constitutional principle ensures that no single arm of government becomes absolute?',
    options: [
      'Unitary Centralization',
      'Checks and Balances',
      'Parliamentary Immunity',
      'Federal Revenue Allocation',
    ],
    correctIndex: 1,
    explanation: 'Checks and Balances empowers Executive, Legislature, and Judiciary to restrain excesses across branches.',
    aiMethodology: 'Cross-referenced against NERDC SS3 Government syllabus Unit 2 (Separation of Powers).',
    teacherReviewer: 'Mrs. Clara Thorne-Peters (Humanities Lead)',
  },
];

export const NoSignupPreviewPage: React.FC<NoSignupPreviewPageProps> = ({ onNavigateRole }) => {
  const [previewTrack, setPreviewTrack] = useState<'jss2_lesson' | 'jamb_60s'>('jss2_lesson');
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(60);
  const [timerRunning, setTimerRunning] = useState<boolean>(true);
  const [completedCount, setCompletedCount] = useState<number>(0);

  const activeDeck = previewTrack === 'jss2_lesson' ? JSS2_MINI_LESSON_QUIZ : JAMB_UTME_SAMPLES;
  const activeQ = activeDeck[questionIndex % activeDeck.length];

  useEffect(() => {
    if (!timerRunning || secondsLeft <= 0) return;
    const t = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(t);
  }, [timerRunning, secondsLeft]);

  const switchTrack = (track: 'jss2_lesson' | 'jamb_60s') => {
    setPreviewTrack(track);
    setQuestionIndex(0);
    setSelectedOption(null);
    setSecondsLeft(60);
    setTimerRunning(true);
  };

  const handleAnswer = (idx: number) => {
    if (selectedOption === null) {
      setCompletedCount((c) => c + 1);
    }
    setSelectedOption(idx);
    setTimerRunning(false);
  };

  const handleNextSample = () => {
    setQuestionIndex((i) => (i + 1) % activeDeck.length);
    setSelectedOption(null);
    setSecondsLeft(60);
    setTimerRunning(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top 3G Fast Preview Header */}
      <section className="bg-[#0B1D3A] text-slate-100 rounded-3xl p-6 sm:p-8 border border-blue-500/30 shadow-xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigateRole('hub')}
            className="inline-flex items-center gap-1.5 text-xs font-sora font-semibold bg-white/10 hover:bg-white/20 text-white px-3.5 py-2 rounded-xl transition cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-emerald-300">
            <Wifi className="w-4 h-4" />
            <span>3G Fast-Load Preview · No Sign-Up</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold block">
              Separate 60-Second Guest Trial Page
            </span>
            <h1 className="font-sora font-extrabold text-2xl sm:text-4xl text-white leading-tight">
              Try a 60-Second Lesson or JAMB UTME Drill Before Signing Up
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-2xl">
              Built for fast loading on any Nigerian or global network. Experience how our transparent AI explanations and certified teacher oversight work—then register on the server application to unlock full JSS 1–3 studios, CBT TestDriller, JAMB 2000–2025 archives, and offline downloads.
            </p>
          </div>

          <div className="lg:col-span-4 bg-white/10 border border-white/20 rounded-2xl p-4 space-y-2.5">
            <div className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>60-Second Sample Clock</span>
            </div>
            <div className="font-mono font-extrabold text-3xl text-white">
              00:{String(secondsLeft).padStart(2, '0')}
            </div>
            <p className="text-[11px] text-slate-200">
              {completedCount > 0
                ? `${completedCount} sample item(s) completed. Ready to unlock full access?`
                : 'Select an option below within 60 seconds to see AI & teacher walkthroughs.'}
            </p>
          </div>
        </div>

        {/* Track Switcher */}
        <div className="flex flex-wrap gap-2 pt-3 border-t border-white/15">
          <button
            type="button"
            onClick={() => switchTrack('jss2_lesson')}
            className={`px-4 py-2.5 rounded-xl text-xs font-sora font-bold transition flex items-center gap-2 cursor-pointer ${
              previewTrack === 'jss2_lesson'
                ? 'bg-amber-400 text-[#0B1D3A]'
                : 'bg-white/10 text-slate-100 hover:bg-white/20'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>60s JSS2 Math Lesson</span>
          </button>

          <button
            type="button"
            onClick={() => switchTrack('jamb_60s')}
            className={`px-4 py-2.5 rounded-xl text-xs font-sora font-bold transition flex items-center gap-2 cursor-pointer ${
              previewTrack === 'jamb_60s'
                ? 'bg-emerald-500 text-[#0B1D3A]'
                : 'bg-white/10 text-slate-100 hover:bg-white/20'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>60s JAMB UTME Drill (2000–2025)</span>
          </button>
        </div>
      </section>

      {/* Main Split: Interactive Sample + Registration Unlock Gate */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Cols: Interactive 60-Second Lesson / Question */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-[#D8DFEA] dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          {previewTrack === 'jss2_lesson' && (
            <div className="p-4 rounded-2xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 space-y-1.5 text-xs sm:text-sm">
              <div className="font-sora font-bold text-[#0B1D3A] dark:text-blue-200">
                Quick Concept Refresher (JSS2 Second Term NERDC):
              </div>
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                Keep equations balanced by applying inverse operations to both sides. For inequalities, use an open circle (<strong>○</strong>) for <code>&lt;</code> or <code>&gt;</code>, a solid dot (<strong>●</strong>) for <code>≤</code> or <code>≥</code>, and <strong>flip the inequality sign</strong> whenever multiplying or dividing by a negative number.
              </p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono font-bold text-blue-700 dark:text-blue-300">{activeQ.track}</span>
            <span className="text-xs font-mono text-slate-500">
              Sample {(questionIndex % activeDeck.length) + 1} of {activeDeck.length}
            </span>
          </div>

          <h2 className="font-sora font-bold text-lg sm:text-xl text-[#0B1D3A] dark:text-white leading-snug">
            {activeQ.question}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {activeQ.options.map((opt, idx) => {
              const answered = selectedOption !== null;
              const isPicked = selectedOption === idx;
              const isCorrect = idx === activeQ.correctIndex;
              let cls =
                'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-[#0B1D3A] dark:text-slate-100 hover:border-blue-400';
              if (answered && isCorrect) {
                cls = 'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-600 text-emerald-950 dark:text-emerald-100 font-bold';
              } else if (answered && isPicked && !isCorrect) {
                cls = 'bg-rose-50 dark:bg-rose-950/70 border-rose-500 text-rose-950 dark:text-rose-100';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleAnswer(idx)}
                  className={`text-left p-4 rounded-2xl border text-xs sm:text-sm transition flex items-center justify-between gap-2 cursor-pointer ${cls}`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </div>
                  {answered && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Transparent AI Explanation + Teacher Oversight Readout */}
          {selectedOption !== null && (
            <div className="space-y-4 pt-3 border-t border-slate-200 dark:border-slate-800">
              <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 space-y-1.5 text-xs sm:text-sm">
                <div className="font-sora font-bold text-[#0B1D3A] dark:text-blue-200">
                  {selectedOption === activeQ.correctIndex ? 'Correct! Step-by-Step Solution:' : 'Worked Solution:'}
                </div>
                <p className="text-slate-800 dark:text-slate-200 leading-relaxed">{activeQ.explanation}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
                  <div className="font-sora font-bold text-[#0B1D3A] dark:text-white flex items-center gap-1.5">
                    <Bot className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span>Transparent AI Explanation</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{activeQ.aiMethodology}</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-1">
                  <div className="font-sora font-bold text-emerald-950 dark:text-emerald-200 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Teacher Oversight Status</span>
                  </div>
                  <p className="text-emerald-900 dark:text-emerald-200 leading-relaxed">
                    Verified by {activeQ.teacherReviewer}. Complete server registration to request teacher overrides &amp; full classwork feedback.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleNextSample}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-[#0B1D3A] dark:text-white text-xs font-sora font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Try Next 60s Question</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateRole('register')}
                  className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0B1D3A] text-xs font-sora font-extrabold flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Register to Unlock Full Platform</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right 4 Cols: Strict Access Gate Notice & Registration CTA */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-[#0B1D3A] text-slate-100 rounded-3xl p-6 border border-blue-500/30 shadow-xl space-y-5">
            <div className="w-11 h-11 rounded-2xl bg-amber-400 text-[#0B1D3A] flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>

            <div className="space-y-1.5">
              <h3 className="font-sora font-extrabold text-lg text-white">
                Complete Registration for Full Access
              </h3>
              <p className="text-xs text-slate-200 leading-relaxed">
                No-sign-up visitors are limited to this 60-second preview page. Register on the iLearnit-365 server application to unlock:
              </p>
            </div>

            <ul className="space-y-2 text-xs text-slate-200">
              <li className="flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <span>Full JSS2 Mathematics Interactive Studio, Classworks &amp; Assignments</span>
              </li>
              <li className="flex items-start gap-2">
                <Play className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>TestDriller CBT Dashboard &amp; JAMB 2000–2025 Past Question Simulator</span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-300 shrink-0 mt-0.5" />
                <span>Transparent AI Explanations with Certified Teacher Oversight</span>
              </li>
              <li className="flex items-start gap-2">
                <BookOpen className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                <span>Installable Device App with Offline Mode (Online &amp; Offline)</span>
              </li>
            </ul>

            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigateRole('register')}
                className="w-full bg-amber-400 hover:bg-amber-300 text-[#0B1D3A] font-sora font-extrabold text-xs py-3.5 px-4 rounded-2xl transition flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <UserPlus className="w-4 h-4" />
                <span>Register on Server Application</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateRole('login')}
                className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/25 font-sora font-bold text-xs py-3 px-4 rounded-2xl transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <KeyRound className="w-4 h-4 text-amber-300" />
                <span>Sign In with 4-Digit PIN</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
