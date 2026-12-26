import {
  DevicePermissionsState,
  PermissionStatusValue,
  RegisteredDeviceRecord,
  RegisteredUser,
  StudentDepartment,
  StudentDetail,
} from '../types';

const DEVICE_ID_KEY = 'ilearnit365_device_id_v1';
const PERMISSIONS_KEY = 'ilearnit365_device_permissions_v1';
const MAX_AVATAR_DIM = 320;
const MAX_RAW_UPLOAD_BYTES = 10 * 1024 * 1024; // 10MB raw file cap
const MAX_DATA_URL_LENGTH = 185000; // ~138KB JPEG binary cap

export const ALLOWED_AVATAR_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export function isSafeAvatarUrl(url?: string | null): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.length > 260000) return false;
  if (/^data:image\/(jpeg|jpg|png|webp);base64,[a-zA-Z0-9+/=]+$/i.test(trimmed)) return true;
  if (/^https?:\/\/[^\s"'<>]+$/i.test(trimmed)) return true;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//') && !trimmed.includes('..')) return true;
  return false;
}

export function getInitials(name?: string): string {
  if (!name) return 'U';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export async function compressProfilePhotoFile(file: File): Promise<string> {
  if (!ALLOWED_AVATAR_MIME_TYPES.includes(file.type.toLowerCase())) {
    throw new Error('Only JPG, PNG, or WebP photos are allowed.');
  }
  if (file.size > MAX_RAW_UPLOAD_BYTES) {
    throw new Error('Photo must be smaller than 10 MB.');
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid or corrupted image file.'));
      img.onload = () => {
        const result = drawCompressedAvatar(img, img.naturalWidth || img.width, img.naturalHeight || img.height);
        if (!result) {
          reject(new Error('Failed to process the uploaded photo.'));
          return;
        }
        resolve(result);
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  });
}

export function capturePhotoFromCameraStream(videoEl: HTMLVideoElement): string | null {
  const width = videoEl.videoWidth || 320;
  const height = videoEl.videoHeight || 240;
  return drawCompressedAvatar(videoEl, width, height);
}

function drawCompressedAvatar(
  source: CanvasImageSource,
  srcWidth: number,
  srcHeight: number
): string | null {
  if (!srcWidth || !srcHeight) return null;
  const canvas = document.createElement('canvas');
  // Center-crop square avatar up to MAX_AVATAR_DIM
  const minSide = Math.min(srcWidth, srcHeight);
  const sx = (srcWidth - minSide) / 2;
  const sy = (srcHeight - minSide) / 2;
  const target = Math.min(MAX_AVATAR_DIM, Math.max(160, minSide));
  canvas.width = target;
  canvas.height = target;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, target, target);
  ctx.drawImage(source, sx, sy, minSide, minSide, 0, 0, target, target);

  let quality = 0.8;
  let dataUrl = canvas.toDataURL('image/jpeg', quality);
  while (dataUrl.length > MAX_DATA_URL_LENGTH && quality > 0.35) {
    quality -= 0.12;
    dataUrl = canvas.toDataURL('image/jpeg', quality);
  }
  return isSafeAvatarUrl(dataUrl) ? dataUrl : null;
}

export function getOrCreateDeviceId(): string {
  if (typeof window === 'undefined') return 'DEV-SERVER';
  try {
    const existing = window.localStorage.getItem(DEVICE_ID_KEY);
    if (existing && /^[A-Za-z0-9_-]{8,64}$/.test(existing)) return existing;
    const rand =
      typeof crypto !== 'undefined' && crypto.getRandomValues
        ? Array.from(crypto.getRandomValues(new Uint8Array(6)))
            .map((b) => b.toString(16).padStart(2, '0'))
            .join('')
        : Math.random().toString(36).slice(2, 14);
    const id = `DEV-${rand.toUpperCase()}`;
    window.localStorage.setItem(DEVICE_ID_KEY, id);
    return id;
  } catch {
    return `DEV-${Date.now().toString(36).toUpperCase()}`;
  }
}

export function getDefaultPermissionsState(): DevicePermissionsState {
  return {
    camera: 'prompt',
    microphone: 'prompt',
    notifications: 'prompt',
    storage: 'granted',
    updatedAt: new Date().toISOString(),
  };
}

export function getStoredDevicePermissions(): DevicePermissionsState {
  if (typeof window === 'undefined') return getDefaultPermissionsState();
  try {
    const raw = window.localStorage.getItem(PERMISSIONS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DevicePermissionsState;
      if (parsed && parsed.camera) return parsed;
    }
  } catch {
    // Ignore storage issues
  }
  return getDefaultPermissionsState();
}

export function saveStoredDevicePermissions(perms: DevicePermissionsState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PERMISSIONS_KEY, JSON.stringify(perms));
  } catch {
    // Ignore quota issues
  }
}

export async function queryDevicePermissions(): Promise<DevicePermissionsState> {
  const current = getStoredDevicePermissions();
  const next: DevicePermissionsState = { ...current, updatedAt: new Date().toISOString() };

  if (typeof navigator === 'undefined') return next;

  // Camera & Mic via Permissions API if supported
  if ('permissions' in navigator && typeof navigator.permissions.query === 'function') {
    try {
      const cam = await navigator.permissions.query({ name: 'camera' as PermissionName });
      next.camera = mapPermissionState(cam.state);
    } catch {
      if (!navigator.mediaDevices?.getUserMedia) next.camera = 'unavailable';
    }
    try {
      const mic = await navigator.permissions.query({ name: 'microphone' as PermissionName });
      next.microphone = mapPermissionState(mic.state);
    } catch {
      if (!navigator.mediaDevices?.getUserMedia) next.microphone = 'unavailable';
    }
  } else if (!navigator.mediaDevices?.getUserMedia) {
    next.camera = 'unavailable';
    next.microphone = 'unavailable';
  }

  // Notifications API
  if (typeof window !== 'undefined' && 'Notification' in window) {
    next.notifications =
      Notification.permission === 'granted'
        ? 'granted'
        : Notification.permission === 'denied'
          ? 'denied'
          : 'prompt';
  } else {
    next.notifications = 'unavailable';
  }

  // Persistent Offline Storage
  if (navigator.storage && typeof navigator.storage.persisted === 'function') {
    try {
      const persisted = await navigator.storage.persisted();
      next.storage = persisted ? 'granted' : current.storage === 'granted' ? 'granted' : 'prompt';
    } catch {
      next.storage = 'granted';
    }
  } else {
    next.storage = 'granted';
  }

  saveStoredDevicePermissions(next);
  return next;
}

function mapPermissionState(state: string): PermissionStatusValue {
  if (state === 'granted') return 'granted';
  if (state === 'denied') return 'denied';
  if (state === 'prompt') return 'prompt';
  return 'unavailable';
}

export async function requestDevicePermission(
  kind: 'camera' | 'microphone' | 'notifications' | 'storage'
): Promise<{ status: PermissionStatusValue; permissions: DevicePermissionsState; message: string }> {
  const perms = await queryDevicePermissions();
  let status: PermissionStatusValue = perms[kind];
  let message = '';

  if (kind === 'camera') {
    if (!navigator.mediaDevices?.getUserMedia) {
      status = 'unavailable';
      message = 'Camera is not available on this device or browser.';
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        stream.getTracks().forEach((t) => t.stop());
        status = 'granted';
        message = 'Camera permission granted.';
      } catch {
        status = 'denied';
        message = 'Camera permission denied. Enable it in browser settings.';
      }
    }
  } else if (kind === 'microphone') {
    if (!navigator.mediaDevices?.getUserMedia) {
      status = 'unavailable';
      message = 'Microphone is not available on this device or browser.';
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((t) => t.stop());
        status = 'granted';
        message = 'Microphone permission granted for live classes.';
      } catch {
        status = 'denied';
        message = 'Microphone permission denied. Enable it in browser settings.';
      }
    }
  } else if (kind === 'notifications') {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      status = 'unavailable';
      message = 'Notifications are not supported in this browser.';
    } else {
      try {
        const res = await Notification.requestPermission();
        status = res === 'granted' ? 'granted' : res === 'denied' ? 'denied' : 'prompt';
        message =
          status === 'granted'
            ? 'Live class notifications enabled.'
            : 'Notification permission not granted.';
      } catch {
        status = 'denied';
        message = 'Could not request notification permission.';
      }
    }
  } else if (kind === 'storage') {
    if (navigator.storage && typeof navigator.storage.persist === 'function') {
      try {
        const ok = await navigator.storage.persist();
        status = ok ? 'granted' : 'prompt';
        message = ok
          ? 'Offline device storage locked for uninterrupted access.'
          : 'Standard browser storage active for offline learning.';
      } catch {
        status = 'granted';
        message = 'Browser local storage active for offline mode.';
      }
    } else {
      status = 'granted';
      message = 'Browser local storage active for offline mode.';
    }
  }

  const updated: DevicePermissionsState = {
    ...perms,
    [kind]: status,
    updatedAt: new Date().toISOString(),
  };
  saveStoredDevicePermissions(updated);
  return { status, permissions: updated, message };
}

export function collectDeviceInfo(permissions?: DevicePermissionsState): Omit<
  RegisteredDeviceRecord,
  'userId' | 'studentId' | 'userName' | 'userEmail' | 'userRole' | 'userAvatar' | 'gradeLevel' | 'department' | 'isJambCandidate' | 'online' | 'registeredAt' | 'lastSeenAt'
> {
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : 'Unknown';
  const width = typeof window !== 'undefined' ? window.screen?.width || window.innerWidth : 0;
  const height = typeof window !== 'undefined' ? window.screen?.height || window.innerHeight : 0;

  let deviceType: 'Mobile' | 'Tablet' | 'Desktop' = 'Desktop';
  if (/iPad|Tablet|PlayBook|Silk/i.test(ua) || (width >= 600 && width <= 1024 && /Android/i.test(ua))) {
    deviceType = 'Tablet';
  } else if (/Mobile|iPhone|iPod|Android.*Mobile|Windows Phone|BlackBerry/i.test(ua)) {
    deviceType = 'Mobile';
  }

  let os = 'Unknown OS';
  if (/Windows NT/i.test(ua)) os = 'Windows';
  else if (/Android/i.test(ua)) os = 'Android';
  else if (/iPhone|iPad|iPod/i.test(ua)) os = 'iOS';
  else if (/Mac OS X/i.test(ua)) os = 'macOS';
  else if (/CrOS/i.test(ua)) os = 'ChromeOS';
  else if (/Linux/i.test(ua)) os = 'Linux';

  let browser = 'Browser';
  if (/Edg\//i.test(ua)) browser = 'Edge';
  else if (/OPR\//i.test(ua) || /Opera/i.test(ua)) browser = 'Opera';
  else if (/Chrome\//i.test(ua) && !/Edg\//i.test(ua)) browser = 'Chrome';
  else if (/Firefox\//i.test(ua)) browser = 'Firefox';
  else if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) browser = 'Safari';

  return {
    deviceId: getOrCreateDeviceId(),
    deviceType,
    os,
    browser,
    screenSize: width && height ? `${width}×${height}` : 'Unknown',
    userAgentShort: `${browser} on ${os} (${deviceType})`,
    permissions: permissions || getStoredDevicePermissions(),
  };
}

export async function syncDeviceHeartbeatToServer(
  user: Pick<
    RegisteredUser | StudentDetail,
    'id' | 'studentId' | 'name' | 'avatar' | 'gradeLevel' | 'department' | 'isJambCandidate'
  > & { role?: 'student' | 'teacher' | 'parent'; email?: string; devicePermissions?: DevicePermissionsState }
): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    const perms = user.devicePermissions || getStoredDevicePermissions();
    const info = collectDeviceInfo(perms);
    await fetch('/api/public/device-heartbeat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        deviceId: info.deviceId,
        userId: user.id,
        studentId: user.studentId,
        userName: user.name,
        userEmail: user.email || '',
        userRole: user.role || 'student',
        userAvatar: isSafeAvatarUrl(user.avatar) ? user.avatar : '',
        gradeLevel: user.gradeLevel || 'JSS2',
        department: user.department || inferDepartmentFromGrade(user.gradeLevel),
        isJambCandidate: Boolean(user.isJambCandidate || extractCanonicalClassLevel(user.gradeLevel) === 'JAMB'),
        deviceType: info.deviceType,
        os: info.os,
        browser: info.browser,
        screenSize: info.screenSize,
        userAgentShort: info.userAgentShort,
        permissions: perms,
      }),
    });
  } catch {
    // Silent best-effort heartbeat
  }
}

export type CanonicalClassLevel =
  | 'JSS1'
  | 'JSS2'
  | 'JSS3'
  | 'SSS1'
  | 'SSS2'
  | 'SSS3'
  | 'JAMB'
  | 'Primary'
  | 'Other';

export function extractCanonicalClassLevel(gradeLevel?: string): CanonicalClassLevel {
  const g = (gradeLevel || '').toUpperCase();
  if (g.includes('JAMB') || g.includes('UTME')) return 'JAMB';
  if (g.includes('JSS1') || g.includes('JSS 1')) return 'JSS1';
  if (g.includes('JSS2') || g.includes('JSS 2')) return 'JSS2';
  if (g.includes('JSS3') || g.includes('JSS 3')) return 'JSS3';
  if (g.includes('SSS1') || g.includes('SSS 1') || g.includes('SS1') || g.includes('SS 1')) return 'SSS1';
  if (g.includes('SSS2') || g.includes('SSS 2') || g.includes('SS2') || g.includes('SS 2')) return 'SSS2';
  if (g.includes('SSS3') || g.includes('SSS 3') || g.includes('SS3') || g.includes('SS 3')) return 'SSS3';
  if (g.includes('PRIMARY')) return 'Primary';
  return 'Other';
}

export function isJssClassLevel(gradeLevel?: string): boolean {
  const level = extractCanonicalClassLevel(gradeLevel);
  return level === 'JSS1' || level === 'JSS2' || level === 'JSS3';
}

export function isSssClassLevel(gradeLevel?: string): boolean {
  const level = extractCanonicalClassLevel(gradeLevel);
  return level === 'SSS1' || level === 'SSS2' || level === 'SSS3';
}

export function isJambUser(user?: { gradeLevel?: string; isJambCandidate?: boolean } | null): boolean {
  if (!user) return false;
  return Boolean(user.isJambCandidate) || extractCanonicalClassLevel(user.gradeLevel) === 'JAMB';
}

export function inferDepartmentFromGrade(gradeLevel?: string): StudentDepartment {
  const g = (gradeLevel || '').toLowerCase();
  if (g.includes('commercial') || g.includes('accounting') || g.includes('commerce')) return 'Commercial';
  if (g.includes('arts') || g.includes('humanities') || g.includes('literature') || g.includes('government')) {
    return 'Arts & Humanities';
  }
  if (g.includes('science')) return 'Science';
  if (isJssClassLevel(gradeLevel)) return 'Junior Secondary';
  return 'General';
}

export const JSS_SUBJECTS_CATALOG: Record<'JSS1' | 'JSS2' | 'JSS3', string[]> = {
  JSS1: [
    'JSS1 Mathematics',
    'English Studies',
    'Basic Science',
    'Basic Technology',
    'Cultural & Creative Arts (CCA)',
    'Computer Studies / Cybersecurity Intro',
    'Social Studies',
    'Civic Education',
    'Business Studies',
    'Agricultural Science',
  ],
  JSS2: [
    'JSS2 Mathematics',
    'English Studies',
    'Basic Science',
    'Basic Technology',
    'Cultural & Creative Arts (CCA)',
    'Computer Studies / Cybersecurity Intro',
    'Social Studies',
    'Civic Education',
    'Business Studies',
    'Agricultural Science',
  ],
  JSS3: [
    'JSS3 Mathematics',
    'English Studies',
    'Basic Science (BECE Prep)',
    'Basic Technology',
    'Cultural & Creative Arts (CCA)',
    'Computer Studies / Cybersecurity',
    'Social Studies',
    'Civic Education',
    'Business Studies',
    'Agricultural Science',
  ],
};

export const DEPARTMENT_SUBJECTS_CATALOG: Record<'Science' | 'Arts & Humanities' | 'Commercial', string[]> = {
  Science: [
    'Use of English',
    'Mathematics',
    'Physics',
    'Chemistry',
    'Biology',
    'Further Mathematics',
    'Computer Science',
    'Agricultural Science',
  ],
  'Arts & Humanities': [
    'Use of English',
    'Literature in English',
    'Government',
    'Christian Religious Studies (CRS)',
    'Islamic Religious Studies (IRS)',
    'History',
    'Civic Education',
    'Economics',
  ],
  Commercial: [
    'Use of English',
    'Mathematics',
    'Economics',
    'Commerce',
    'Financial Accounting',
    'Government',
    'Civic Education',
    'Business Studies',
  ],
};

export function getDepartmentSubjects(dept?: string): string[] {
  if (dept === 'Science') return DEPARTMENT_SUBJECTS_CATALOG.Science;
  if (dept === 'Arts & Humanities') return DEPARTMENT_SUBJECTS_CATALOG['Arts & Humanities'];
  if (dept === 'Commercial') return DEPARTMENT_SUBJECTS_CATALOG.Commercial;
  return DEPARTMENT_SUBJECTS_CATALOG.Science;
}

export function getJssSubjectsForLevel(gradeLevel?: string): string[] {
  const canonical = extractCanonicalClassLevel(gradeLevel);
  if (canonical === 'JSS1' || canonical === 'JSS2' || canonical === 'JSS3') {
    return JSS_SUBJECTS_CATALOG[canonical];
  }
  return JSS_SUBJECTS_CATALOG.JSS2;
}

export function getDefaultJambSubjectsForDepartment(dept?: string): string[] {
  if (dept === 'Arts & Humanities') {
    return ['Use of English', 'Literature in English', 'Government', 'Christian Religious Studies (CRS)'];
  }
  if (dept === 'Commercial') {
    return ['Use of English', 'Mathematics', 'Economics', 'Financial Accounting'];
  }
  return ['Use of English', 'Mathematics', 'Physics', 'Chemistry'];
}
