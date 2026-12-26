import { ClassroomInvitedStudent, ClassroomSession } from '../types';

export function buildClassroomWsUrl(): string {
  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${protocol}//${window.location.host}/ws/classroom`;
}

export function buildClassroomShareUrl(sharePath: string): string {
  return `${window.location.origin}${sharePath}`;
}

export async function fetchClassrooms(studentFilter?: string): Promise<ClassroomSession[]> {
  const qs = studentFilter ? `?student=${encodeURIComponent(studentFilter)}` : '';
  const res = await fetch(`/api/classrooms${qs}`, { cache: 'no-store' });
  if (!res.ok) return [];
  const data = await res.json();
  return Array.isArray(data.classrooms) ? data.classrooms : [];
}

export async function fetchClassroomById(roomId: string): Promise<ClassroomSession | null> {
  const res = await fetch(`/api/classrooms/${encodeURIComponent(roomId)}`, { cache: 'no-store' });
  if (!res.ok) return null;
  const data = await res.json();
  return data.classroom || null;
}

export async function createClassroomSession(payload: {
  title: string;
  subject: string;
  gradeLevel: string;
  department?: string;
  targetTrack?: 'jss' | 'sss' | 'jamb' | 'all';
  notes?: string;
  scheduledFor?: string;
  teacherId?: string;
  teacherName: string;
  teacherEmail?: string;
  invitedStudents: ClassroomInvitedStudent[];
}): Promise<ClassroomSession> {
  const res = await fetch('/api/classrooms', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Could not create classroom session.');
  }
  return data.classroom;
}

export async function inviteStudentsToClassroom(
  roomId: string,
  invitedStudents: ClassroomInvitedStudent[]
): Promise<ClassroomSession> {
  const res = await fetch(`/api/classrooms/${encodeURIComponent(roomId)}/invite`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ invitedStudents }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Could not invite students.');
  }
  return data.classroom;
}

export async function endClassroomSession(roomId: string): Promise<ClassroomSession | null> {
  const res = await fetch(`/api/classrooms/${encodeURIComponent(roomId)}/end`, {
    method: 'POST',
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data.classroom || null;
}

export async function deleteClassroomSession(roomId: string): Promise<boolean> {
  const res = await fetch(`/api/classrooms/${encodeURIComponent(roomId)}`, {
    method: 'DELETE',
  });
  return res.ok;
}

export function isClassroomVisibleToStudent(
  room: ClassroomSession,
  student: {
    id?: string;
    studentId?: string;
    name?: string;
    email?: string;
    gradeLevel?: string;
    department?: string;
    isJambCandidate?: boolean;
    jambSubjects?: string[];
  }
): boolean {
  const sId = (student.id || '').trim().toLowerCase();
  const sCode = (student.studentId || '').trim().toLowerCase();
  const sEmail = (student.email || '').trim().toLowerCase();
  const sName = (student.name || '').trim().toLowerCase();
  const sGrade = (student.gradeLevel || '').trim().toUpperCase();
  const sDept = (student.department || '').trim().toLowerCase();
  const sIsJamb = Boolean(student.isJambCandidate) || sGrade.includes('JAMB') || sGrade.includes('UTME');

  // If explicitly invited by name/ID/email, always show
  const explicitlyInvited = (room.invitedStudents || []).some((inv) => {
    const iId = (inv.id || '').trim().toLowerCase();
    const iCode = (inv.studentId || '').trim().toLowerCase();
    const iEmail = (inv.email || '').trim().toLowerCase();
    const iName = (inv.name || '').trim().toLowerCase();
    return (
      (sId && (iId === sId || iCode === sId)) ||
      (sCode && (iCode === sCode || iId === sCode)) ||
      (sEmail && iEmail && iEmail === sEmail) ||
      (sName && iName && (iName === sName || iName.includes(sName) || sName.includes(iName)))
    );
  });
  if (explicitlyInvited) return true;

  // If teacher selected specific invited students (and this student isn't one), keep private
  if (room.invitedStudents && room.invitedStudents.length > 0) return false;

  // Open classroom matching by target track, class level, department, and JAMB subject
  const roomGrade = (room.gradeLevel || '').trim().toUpperCase();
  const roomDept = (room.department || '').trim().toLowerCase();
  const roomSubject = (room.subject || '').trim().toLowerCase();
  const track = room.targetTrack || (roomGrade.includes('JAMB') ? 'jamb' : roomGrade.includes('SSS') ? 'sss' : roomGrade.includes('JSS') ? 'jss' : 'all');

  if (track === 'all') return true;
  if (track === 'jamb') {
    if (!sIsJamb) return false;
    if (roomDept && roomDept !== 'all' && sDept && !sDept.includes(roomDept) && !roomDept.includes(sDept)) {
      return false;
    }
    if (student.jambSubjects && student.jambSubjects.length > 0 && roomSubject) {
      return student.jambSubjects.some((sub) => {
        const subL = sub.toLowerCase();
        return subL.includes(roomSubject) || roomSubject.includes(subL);
      });
    }
    return true;
  }
  if (track === 'sss') {
    if (!sGrade.includes('SSS') && !sGrade.includes('SS1') && !sGrade.includes('SS2') && !sGrade.includes('SS3')) {
      return false;
    }
    if (roomDept && roomDept !== 'all' && sDept) {
      return sDept.includes(roomDept) || roomDept.includes(sDept);
    }
    return true;
  }
  if (track === 'jss') {
    if (!sGrade.includes('JSS')) return false;
    const matchLevel = ['JSS1', 'JSS2', 'JSS3'].find((lvl) => roomGrade.replace(/\s+/g, '').includes(lvl));
    if (matchLevel && !sGrade.replace(/\s+/g, '').includes(matchLevel)) {
      return false;
    }
    return true;
  }
  return true;
}

export function subscribeClassroomNotifications(
  onEvent: (event: { type: string; classroom?: ClassroomSession }) => void
): () => void {
  let ws: WebSocket | null = null;
  let closed = false;
  let reconnectTimer: number | null = null;

  const connect = () => {
    if (closed) return;
    try {
      ws = new WebSocket(buildClassroomWsUrl());
      ws.onopen = () => {
        ws?.send(JSON.stringify({ type: 'subscribe_notifications' }));
      };
      ws.onmessage = (evt) => {
        try {
          const data = JSON.parse(evt.data);
          if (
            data.type === 'classroom:invited' ||
            data.type === 'classroom:ended' ||
            data.type === 'classroom:updated'
          ) {
            onEvent(data);
          }
        } catch {
          // Ignore malformed event
        }
      };
      ws.onclose = () => {
        if (!closed) {
          reconnectTimer = window.setTimeout(connect, 3500);
        }
      };
    } catch {
      if (!closed) {
        reconnectTimer = window.setTimeout(connect, 5000);
      }
    }
  };

  connect();

  return () => {
    closed = true;
    if (reconnectTimer) window.clearTimeout(reconnectTimer);
    if (ws) {
      try {
        ws.close();
      } catch {
        // Ignore
      }
    }
  };
}

// Curated junior school quick-invite directory combined with any registered server users
export const JUNIOR_SCHOOL_QUICK_ROSTER: ClassroomInvitedStudent[] = [
  { id: 'st-101', studentId: 'i365-STU-8842', name: 'Samuel Adebayo', email: 'samuel.adebayo@ilearnit.edu.ng', gradeLevel: 'JSS3' },
  { id: 'jss1-a01', studentId: 'i365-JSS1-101', name: 'Adaeze Okafor', email: 'adaeze.okafor@ilearnit.edu.ng', gradeLevel: 'JSS1' },
  { id: 'jss1-a02', studentId: 'i365-JSS1-102', name: 'Ibrahim Musa', email: 'ibrahim.musa@ilearnit.edu.ng', gradeLevel: 'JSS1' },
  { id: 'jss2-b01', studentId: 'i365-JSS2-201', name: 'Chinedu Eze', email: 'chinedu.eze@ilearnit.edu.ng', gradeLevel: 'JSS2' },
  { id: 'jss2-b02', studentId: 'i365-JSS2-202', name: 'Zainab Bello', email: 'zainab.bello@ilearnit.edu.ng', gradeLevel: 'JSS2' },
  { id: 'jss3-c01', studentId: 'i365-JSS3-301', name: 'Toluwani Balogun', email: 'tolu.balogun@ilearnit.edu.ng', gradeLevel: 'JSS3' },
];
