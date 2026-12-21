import React from 'react';
import { Lock, KeyRound, UserPlus, ShieldCheck, Play, GraduationCap, ArrowRight } from 'lucide-react';
import { UserRole } from '../types';

interface AuthGuardNoticeProps {
  targetRole: UserRole;
  onNavigateToAuth: () => void;
  onNavigateToRegister?: () => void;
  onOpenFreePreview?: () => void;
}

export const AuthGuardNotice: React.FC<AuthGuardNoticeProps> = ({
  targetRole,
  onNavigateToAuth,
  onNavigateToRegister,
  onOpenFreePreview,
}) => {
  const getRoleTitle = () => {
    switch (targetRole) {
      case 'student':
        return 'Registered Student Dashboard & Offline Study';
      case 'teacher':
        return 'Registered Teacher & Class Portal';
      case 'parent':
        return 'Parent & Guardian Progress Portal';
      case 'jss2_math':
        return 'JSS2 Second Term Interactive Mathematics Studio';
      case 'jss_math':
        return 'Junior Secondary (JSS 1–3) Course Outlines & Syllabus';
      case 'jamb_driller':
        return 'JAMB Learning Center & 2000–2025 Test Driller';
      case 'cbt':
        return 'TestDriller-Style CBT Examination Dashboard';
      case 'cyber_security':
        return 'Cybersecurity Curriculum & Lab';
      case 'study_hub':
        return 'Study Hub & Encrypted Academic Notes';
      case 'results':
        return 'Official Academic Results & Transcripts';
      case 'cgpa':
        return 'CGPA & Honors Calculator';
      case 'support':
        return 'Student Support & Academic Help Desk';
      default:
        return 'Registered Learning Portal';
    }
  };

  return (
    <div className="min-h-[calc(100vh-160px)] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center relative z-10">
      <div className="max-w-xl w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 sm:p-10 shadow-2xl text-center space-y-6 relative overflow-hidden">
        <div className="w-16 h-16 rounded-3xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-600 flex items-center justify-center mx-auto shadow-md">
          <Lock className="w-8 h-8 text-amber-600 dark:text-amber-400" />
        </div>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-200 bg-amber-100 dark:bg-amber-950/70 border border-amber-200 dark:border-amber-700 px-3 py-1 rounded-xl uppercase tracking-wider font-mono">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-700 dark:text-amber-300" /> Registration Required
          </div>
          <h2 className="text-2xl font-extrabold font-sora text-[#0B1D3A] dark:text-white">
            {getRoleTitle()}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-md mx-auto">
            Register on the iLearnit-365 server application or sign in with your 4-digit PIN to unlock full portals, classworks, CBT drills, and offline device access. Without signing up, you can still try our dedicated 60-second preview page.
          </p>
        </div>

        <div className="bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-left text-xs space-y-2 max-w-md mx-auto text-slate-700 dark:text-slate-200">
          <div className="font-bold text-[#0B1D3A] dark:text-white flex items-center gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-2">
            <GraduationCap className="w-4 h-4 text-blue-600" /> Unlocked When Registered:
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600 font-bold">✓</span>
            <span>JSS2 Second Term Interactive Math Studio, Classworks &amp; Assignments</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600 font-bold">✓</span>
            <span>TestDriller CBT Dashboard &amp; JAMB UTME (2000–2025) Past Questions</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600 font-bold">✓</span>
            <span>Installable Device App with Full Offline &amp; Online Access</span>
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
          {onNavigateToRegister && (
            <button
              type="button"
              onClick={onNavigateToRegister}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-sora font-extrabold text-xs py-3.5 px-6 rounded-2xl transition shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <UserPlus className="w-4 h-4 text-white" />
              <span>Register on Server Website</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onNavigateToAuth}
            className="w-full sm:w-auto bg-[#0B1D3A] hover:bg-[#132C54] text-white font-sora font-extrabold text-xs py-3.5 px-6 rounded-2xl transition shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <KeyRound className="w-4 h-4 text-amber-300" />
            <span>Sign In with PIN</span>
          </button>

          {onOpenFreePreview && (
            <button
              type="button"
              onClick={onOpenFreePreview}
              className="w-full sm:w-auto bg-amber-400 hover:bg-amber-300 text-[#0B1D3A] font-sora font-extrabold text-xs py-3.5 px-6 rounded-2xl transition shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>Free 60s Preview (No Sign-Up)</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

