import React from 'react';
import { UserRole } from '../types';
import { WifiOff, Globe } from 'lucide-react';

interface FooterProps {
  onSelectRole: (role: UserRole) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectRole }) => {
  return (
    <footer className="bg-[#0B1D3A] text-slate-200 border-t border-[#132C54] mt-16 py-12 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-slate-700/80">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl overflow-hidden border border-cyan-400/40 bg-white p-0.5 shadow-md">
              <img
                src="/ilearnit-santa-emblem.jpg"
                alt="iLearnit-365 Academy Logo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain rounded-xl"
              />
            </div>
            <div>
              <div className="font-sora font-extrabold text-2xl text-white tracking-tight flex items-center gap-1">
                iLearnit<span className="text-amber-300">-365</span>
              </div>
              <p className="text-[11px] font-mono uppercase text-amber-300 font-bold">
                Learn • Grow • Achieve
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-100">
            <button type="button" onClick={() => onSelectRole('hub')} className="hover:text-amber-300 transition-colors cursor-pointer">
              Home
            </button>
            <button type="button" onClick={() => onSelectRole('free_preview')} className="text-amber-300 hover:text-white transition-colors cursor-pointer">
              Free 60s Preview (No Sign-Up)
            </button>
            <button type="button" onClick={() => onSelectRole('register')} className="hover:text-blue-300 transition-colors cursor-pointer">
              Register Account
            </button>
            <button type="button" onClick={() => onSelectRole('login')} className="hover:text-emerald-300 transition-colors cursor-pointer">
              Sign In
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-200">
          <p>
            © 2026 iLearnit-365. Register to unlock full JSS1–3, JSS2 Mathematics, TestDriller CBT, and offline app access.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1.5 text-emerald-300">
              <WifiOff className="w-4 h-4" aria-hidden="true" /> Offline App Enabled for Registered Users
            </span>
            <span className="flex items-center gap-1.5 text-slate-200">
              <Globe className="w-4 h-4 text-blue-300" aria-hidden="true" /> Fast Global &amp; Nigeria 3G Load
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

