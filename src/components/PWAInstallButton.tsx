import React, { useState } from 'react';
import { Download, CheckCircle2, Smartphone, HardDriveDownload } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { downloadRegisteredOfflineBundle, getOfflinePacks } from '../services/offlineCacheService';
import { JSS2_SECOND_TERM_WEEKS } from '../data/jss2SecondTermMath';

interface PWAInstallButtonProps {
  userSignedIn: boolean;
  onRequireAuth?: () => void;
  variant?: 'header' | 'card';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  userSignedIn,
  onRequireAuth,
  variant = 'header',
}) => {
  const { canPromptInstall, isIOS, isInstalled, promptInstall } = usePWAInstall();
  const [showInstructions, setShowInstructions] = useState(false);
  const [packSynced, setPackSynced] = useState(() =>
    getOfflinePacks().some((p) => p.id === 'jss2-math-second-term-complete')
  );

  const syncAllOfflineData = () => {
    downloadRegisteredOfflineBundle([
      {
        id: 'jss2-math-second-term-complete',
        title: 'JSS2 Mathematics Second Term (Weeks 1-12 + Worked Answers)',
        category: 'JSS2 Math & CBT',
        stream: 'JSS2 NERDC',
        itemCount: JSS2_SECOND_TERM_WEEKS.length,
        payload: {
          weeks: JSS2_SECOND_TERM_WEEKS,
          source: '/assets/aistudio/JSS2_Mathematics_Second_Term_Notes_and_Questions_450ed564.md',
        },
      },
      {
        id: 'jss2-math-offline-cbt-pack',
        title: 'JSS2 Second Term TestDriller CBT & Classworks Pack',
        category: 'JSS2 Math & CBT',
        stream: 'JSS2 CBT',
        itemCount: 80,
        payload: {
          source: 'JSS2 Second Term Scheme CBT + Classworks + Assignments',
        },
      },
    ]);
    setPackSynced(true);
  };

  const handleAction = async () => {
    if (!userSignedIn) {
      if (onRequireAuth) onRequireAuth();
      return;
    }

    syncAllOfflineData();

    if (canPromptInstall) {
      await promptInstall();
      return;
    }

    if (!isInstalled) {
      setShowInstructions((prev) => !prev);
    }
  };

  if (variant === 'card') {
    return (
      <div className="bg-white dark:bg-[#0F1E36] border border-slate-200 dark:border-blue-900/50 rounded-2xl p-5 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0B1D3A] text-amber-300 flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-sm font-sora font-bold text-[#0B1D3A] dark:text-white">
                Offline Device App &amp; Study Pack
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                {userSignedIn
                  ? 'Registered account active: install iLearnit-365 on your phone or computer and use lessons, classworks, and CBT offline or online.'
                  : 'Register on the iLearnit-365 server application to download the device app and use all lessons & CBT offline.'}
              </p>
            </div>
          </div>
          {isInstalled && (
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" /> Installed
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleAction}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B1D3A] hover:bg-blue-950 text-white text-xs font-sora font-bold transition cursor-pointer"
          >
            <Download className="w-4 h-4 text-amber-300" aria-hidden="true" />
            <span>
              {!userSignedIn
                ? 'Register to Download App & Offline Pack'
                : isInstalled
                ? packSynced
                  ? 'Offline App Ready (Refresh Cache)'
                  : 'Sync Full Offline Pack'
                : 'Install App & Enable Offline Mode'}
            </span>
          </button>

          {userSignedIn && !packSynced && (
            <button
              type="button"
              onClick={syncAllOfflineData}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 dark:border-blue-800 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-blue-950/60 transition cursor-pointer"
            >
              <HardDriveDownload className="w-4 h-4" aria-hidden="true" />
              <span>Save JSS2 Math Offline</span>
            </button>
          )}
        </div>

        {showInstructions && userSignedIn && !isInstalled && (
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-blue-950/50 border border-slate-200 dark:border-blue-800 text-xs text-slate-700 dark:text-slate-200 space-y-1">
            {isIOS ? (
              <p>
                <strong>iPhone / iPad Safari:</strong> Tap the <strong>Share</strong> icon in Safari, then choose{' '}
                <strong>Add to Home Screen</strong>. Your registered session and downloaded JSS2 lessons stay available offline.
              </p>
            ) : (
              <p>
                <strong>Android / Chrome / Edge:</strong> Open your browser menu and select{' '}
                <strong>Install app</strong> or <strong>Add to Home screen</strong>. Your JSS2 Second Term study pack is already cached locally.
              </p>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleAction}
        title={
          userSignedIn
            ? 'Download app to your device for offline & online access'
            : 'Sign in or register to unlock device install and offline study mode'
        }
        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition cursor-pointer ${
          isInstalled && userSignedIn
            ? 'bg-emerald-950/70 text-emerald-200 border-emerald-500/40'
            : userSignedIn
            ? 'bg-amber-400 text-[#0B1D3A] border-amber-300 hover:bg-amber-300'
            : 'bg-white/10 text-slate-200 border-white/20 hover:bg-white/20'
        }`}
      >
        {isInstalled && userSignedIn ? (
          <>
            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{packSynced ? 'Offline App Ready' : 'Sync Offline'}</span>
          </>
        ) : (
          <>
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{userSignedIn ? 'Download App' : 'Offline (Registered)'}</span>
          </>
        )}
      </button>

      {showInstructions && userSignedIn && !isInstalled && (
        <div className="absolute right-0 mt-2 w-72 z-50 p-3 rounded-xl bg-[#0B1D3A] text-slate-100 border border-blue-700 shadow-2xl text-xs space-y-1.5">
          <div className="flex items-center justify-between font-bold text-amber-300">
            <span>Install iLearnit-365 App</span>
            <button
              type="button"
              onClick={() => setShowInstructions(false)}
              className="text-slate-300 hover:text-white cursor-pointer"
            >
              Close
            </button>
          </div>
          {isIOS ? (
            <p className="text-[11px] leading-relaxed text-slate-200">
              In Safari, tap <strong>Share</strong> then <strong>Add to Home Screen</strong>. Offline study pack is now synced for your registered account.
            </p>
          ) : (
            <p className="text-[11px] leading-relaxed text-slate-200">
              Click the install icon in your browser address bar or menu (&ldquo;Install iLearnit-365&rdquo;). Your offline pack is saved on this device.
            </p>
          )}
        </div>
      )}
    </div>
  );
};
