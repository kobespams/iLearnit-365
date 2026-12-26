import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Upload,
  Mic,
  Bell,
  HardDrive,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  X,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { DevicePermissionsState, PermissionStatusValue } from '../types';
import {
  capturePhotoFromCameraStream,
  compressProfilePhotoFile,
  getInitials,
  getStoredDevicePermissions,
  isSafeAvatarUrl,
  queryDevicePermissions,
  requestDevicePermission,
} from '../services/deviceAndPhotoService';

interface ProfilePhotoAndPermissionsProps {
  name: string;
  avatarUrl?: string;
  onAvatarChange: (dataUrl: string) => void;
  permissions?: DevicePermissionsState;
  onPermissionsChange?: (perms: DevicePermissionsState) => void;
  compact?: boolean;
  darkSurface?: boolean;
}

const STATUS_BADGE: Record<PermissionStatusValue, { label: string; cls: string }> = {
  granted: {
    label: 'Granted',
    cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
  },
  prompt: {
    label: 'Needs Permission',
    cls: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800',
  },
  denied: {
    label: 'Blocked',
    cls: 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-800',
  },
  unavailable: {
    label: 'N/A',
    cls: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border-slate-200 dark:border-slate-700',
  },
};

export const ProfilePhotoAndPermissions: React.FC<ProfilePhotoAndPermissionsProps> = ({
  name,
  avatarUrl,
  onAvatarChange,
  permissions: externalPermissions,
  onPermissionsChange,
  compact = false,
  darkSurface = false,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [perms, setPerms] = useState<DevicePermissionsState>(
    () => externalPermissions || getStoredDevicePermissions()
  );
  const [busyPhoto, setBusyPhoto] = useState(false);
  const [busyPerm, setBusyPerm] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [cameraOpen, setCameraOpen] = useState(false);

  useEffect(() => {
    queryDevicePermissions().then((next) => {
      setPerms(next);
      onPermissionsChange?.(next);
    });
    return () => {
      stopCameraStream();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  };

  const handleFilePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusyPhoto(true);
    setFeedback(null);
    try {
      const dataUrl = await compressProfilePhotoFile(file);
      onAvatarChange(dataUrl);
      setFeedback({ type: 'ok', text: 'Real profile photo attached and optimized.' });
    } catch (err: any) {
      setFeedback({ type: 'err', text: err?.message || 'Could not attach photo.' });
    } finally {
      setBusyPhoto(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleOpenCamera = async () => {
    setFeedback(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setFeedback({ type: 'err', text: 'Camera is unavailable on this device. Use Upload Photo instead.' });
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 640 } },
      });
      streamRef.current = stream;
      setCameraOpen(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      }, 60);
      const next = await queryDevicePermissions();
      setPerms(next);
      onPermissionsChange?.(next);
    } catch {
      setFeedback({
        type: 'err',
        text: 'Camera access was denied. Grant permission in browser settings or upload a photo.',
      });
      const next = await queryDevicePermissions();
      setPerms(next);
      onPermissionsChange?.(next);
    }
  };

  const handleCapturePhoto = () => {
    if (!videoRef.current) return;
    const dataUrl = capturePhotoFromCameraStream(videoRef.current);
    stopCameraStream();
    setCameraOpen(false);
    if (dataUrl) {
      onAvatarChange(dataUrl);
      setFeedback({ type: 'ok', text: 'Live camera photo captured and saved.' });
    } else {
      setFeedback({ type: 'err', text: 'Could not capture frame. Please try again.' });
    }
  };

  const handleCloseCamera = () => {
    stopCameraStream();
    setCameraOpen(false);
  };

  const handleRequestPerm = async (kind: 'camera' | 'microphone' | 'notifications' | 'storage') => {
    setBusyPerm(kind);
    setFeedback(null);
    try {
      const res = await requestDevicePermission(kind);
      setPerms(res.permissions);
      onPermissionsChange?.(res.permissions);
      setFeedback({
        type: res.status === 'granted' ? 'ok' : 'err',
        text: res.message,
      });
    } finally {
      setBusyPerm(null);
    }
  };

  const hasSafeAvatar = isSafeAvatarUrl(avatarUrl);
  const surfaceCls = darkSurface
    ? 'bg-slate-900/70 border-slate-700/80 text-slate-100'
    : 'bg-slate-50 dark:bg-slate-900/70 border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-slate-100';

  const permRows: Array<{
    key: 'camera' | 'microphone' | 'notifications' | 'storage';
    label: string;
    hint: string;
    icon: React.ReactNode;
  }> = [
    { key: 'camera', label: 'Camera', hint: 'Photo & live class video', icon: <Camera className="w-3.5 h-3.5" /> },
    { key: 'microphone', label: 'Microphone', hint: '1-on-1 voice audio', icon: <Mic className="w-3.5 h-3.5" /> },
    { key: 'notifications', label: 'Notifications', hint: 'Live class invites', icon: <Bell className="w-3.5 h-3.5" /> },
    { key: 'storage', label: 'Offline Storage', hint: 'Downloaded lessons', icon: <HardDrive className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className={`rounded-2xl border p-4 space-y-4 ${surfaceCls}`}>
      {/* Real Profile Photo Section */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="relative shrink-0">
          {hasSafeAvatar ? (
            <img
              src={avatarUrl}
              alt={`${name || 'User'} profile photo`}
              className="w-20 h-20 rounded-2xl object-cover border-2 border-emerald-500/70 shadow-md"
            />
          ) : (
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#0B1D3A] to-blue-700 text-white font-sora font-extrabold text-xl flex items-center justify-center border-2 border-blue-400/40 shadow-md">
              {getInitials(name)}
            </div>
          )}
          <span
            title="Verified profile identity"
            className="absolute -bottom-1 -right-1 w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center border-2 border-white dark:border-slate-900"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
          </span>
        </div>

        <div className="flex-1 min-w-0 space-y-2">
          <div>
            <h4 className="text-xs font-sora font-extrabold uppercase tracking-wider">
              Real Profile Photo & Identity
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Attach your real photo (JPG, PNG, or WebP) or take a quick selfie. Automatically compressed for fast Nigeria/global networks.
            </p>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFilePick}
            className="hidden"
          />

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={busyPhoto}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0B1D3A] dark:bg-blue-600 text-white text-[11px] font-bold hover:opacity-95 disabled:opacity-50 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              {busyPhoto ? 'Processing...' : 'Upload Photo'}
            </button>
            <button
              type="button"
              disabled={busyPhoto}
              onClick={handleOpenCamera}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-[11px] font-bold hover:bg-emerald-700 disabled:opacity-50 cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5" />
              Take Photo
            </button>
            {hasSafeAvatar && (
              <button
                type="button"
                onClick={() => onAvatarChange('')}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-600 text-[11px] font-semibold hover:bg-slate-200/60 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-3 h-3" /> Remove
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Inline Camera Capture Modal */}
      {cameraOpen && (
        <div className="rounded-xl overflow-hidden border border-emerald-500/50 bg-slate-950 p-3 space-y-2.5">
          <div className="relative aspect-video max-h-60 bg-black rounded-lg overflow-hidden">
            <video ref={videoRef} playsInline muted className="w-full h-full object-cover scale-x-[-1]" />
          </div>
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={handleCloseCamera}
              className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs font-semibold hover:bg-slate-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleCapturePhoto}
              className="px-4 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5" />
              Capture Photo
            </button>
          </div>
        </div>
      )}

      {/* Device Permissions Matrix */}
      <div className="pt-3 border-t border-slate-200 dark:border-slate-700/80 space-y-2.5">
        <div className="flex items-center justify-between">
          <h4 className="text-[11px] font-sora font-extrabold uppercase tracking-wider">
            Device Permissions
          </h4>
          <button
            type="button"
            onClick={() =>
              queryDevicePermissions().then((next) => {
                setPerms(next);
                onPermissionsChange?.(next);
              })
            }
            className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" /> Refresh
          </button>
        </div>

        <div className={`grid gap-2 ${compact ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'}`}>
          {permRows.map((row) => {
            const state = perms[row.key];
            const badge = STATUS_BADGE[state] || STATUS_BADGE.prompt;
            return (
              <div
                key={row.key}
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-950/60 px-3 py-2"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 text-slate-700 dark:text-slate-200">
                    {row.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold leading-tight truncate">{row.label}</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{row.hint}</div>
                  </div>
                </div>
                {state === 'granted' ? (
                  <span
                    className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[10px] font-bold ${badge.cls}`}
                  >
                    <CheckCircle2 className="w-3 h-3" /> {badge.label}
                  </span>
                ) : state === 'unavailable' ? (
                  <span className={`shrink-0 px-2 py-0.5 rounded-lg border text-[10px] font-bold ${badge.cls}`}>
                    {badge.label}
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={busyPerm === row.key}
                    onClick={() => handleRequestPerm(row.key)}
                    className={`shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[10px] font-bold hover:opacity-90 cursor-pointer ${
                      state === 'denied' ? badge.cls : 'bg-blue-600 text-white border-blue-600'
                    }`}
                  >
                    {state === 'denied' ? (
                      <XCircle className="w-3 h-3" />
                    ) : (
                      <AlertTriangle className="w-3 h-3" />
                    )}
                    {busyPerm === row.key ? '...' : state === 'denied' ? 'Retry' : 'Allow'}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {feedback && (
        <div
          className={`text-[11px] font-semibold px-3 py-2 rounded-xl border ${
            feedback.type === 'ok'
              ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
              : 'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
          }`}
        >
          {feedback.text}
        </div>
      )}
    </div>
  );
};
