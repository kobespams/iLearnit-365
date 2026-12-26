import React, { useState, useEffect, useCallback, Suspense, lazy } from 'react';
import { UserRole, StudentDetail, Announcement, ClassroomSession } from './types';
import {
  fetchClassrooms,
  isClassroomVisibleToStudent,
  subscribeClassroomNotifications,
} from './services/classroomService';
import { Header } from './components/Header';
import { HubNavigationHeader } from './components/HubNavigationHeader';
import { RoleHub } from './components/RoleHub';
import { OfflineBanner } from './components/OfflineBanner';
import { AdminRestrictionGuard } from './components/AdminRestrictionGuard';
import { LoginPage } from './components/LoginPage';
import { RegistrationPage } from './components/RegistrationPage';
import { SignInModal } from './components/SignInModal';
import { AuthGuardNotice } from './components/AuthGuardNotice';
import { AnnouncementNewslineTicker } from './components/AnnouncementNewslineTicker';
import { SwiftPageNavigator } from './components/SwiftPageNavigator';
import { Footer } from './components/Footer';
import { applyTheme, getInitialTheme } from './utils/theme';
import { getActive3FAClearance, revoke3FAClearance, subscribeAdminSession, Admin3FASession } from './services/admin3FAService';
import {
  getActiveRegisteredSession,
  saveActiveRegisteredSession,
  clearActiveRegisteredSession,
  getRegisteredUsers,
  userToStudentDetail,
  updateUserProfile,
} from './services/authStorage';
import {
  isJambUser,
  syncDeviceHeartbeatToServer,
} from './services/deviceAndPhotoService';
import {
  INITIAL_STUDENT_COURSES,
  INITIAL_ASSIGNMENTS,
  INITIAL_CLASSES,
  CURRENT_STUDENT_PROFILE,
  SAMPLE_STUDENTS,
  INITIAL_TEACHER_NOTES,
  SAMPLE_QUIZ_QUESTIONS,
  INITIAL_ANNOUNCEMENTS,
} from './data/mockData';

// Lazy-load heavy portals & modules to keep initial 3G bundle lightweight
const StudentPortal = lazy(() => import('./components/StudentPortal').then((m) => ({ default: m.StudentPortal })));
const TeacherPortal = lazy(() => import('./components/TeacherPortal').then((m) => ({ default: m.TeacherPortal })));
const ParentPortal = lazy(() => import('./components/ParentPortal').then((m) => ({ default: m.ParentPortal })));
const JAMBTestDriller = lazy(() => import('./components/JAMBTestDriller').then((m) => ({ default: m.JAMBTestDriller })));
const NoSignupPreviewPage = lazy(() =>
  import('./components/NoSignupPreviewPage').then((m) => ({ default: m.NoSignupPreviewPage }))
);
const JSS2MathInteractiveStudio = lazy(() =>
  import('./components/JSS2MathInteractiveStudio').then((m) => ({ default: m.JSS2MathInteractiveStudio }))
);
const JSSAllSubjectsExplorer = lazy(() =>
  import('./components/JSSAllSubjectsExplorer').then((m) => ({ default: m.JSSAllSubjectsExplorer }))
);
const AdminBackendLogsPortal = lazy(() =>
  import('./components/AdminBackendLogsPortal').then((m) => ({ default: m.AdminBackendLogsPortal }))
);
const CyberSecurityExplorer = lazy(() =>
  import('./components/CyberSecurityExplorer').then((m) => ({ default: m.CyberSecurityExplorer }))
);
const CBTExamInterface = lazy(() =>
  import('./components/CBTExamInterface').then((m) => ({ default: m.CBTExamInterface }))
);
const StudentStudyHub = lazy(() => import('./components/StudentStudyHub').then((m) => ({ default: m.StudentStudyHub })));
const ResultsHub = lazy(() => import('./components/ResultsHub').then((m) => ({ default: m.ResultsHub })));
const CGPACalculatorHub = lazy(() =>
  import('./components/CGPACalculatorHub').then((m) => ({ default: m.CGPACalculatorHub }))
);
const SupportHelpDeskHub = lazy(() =>
  import('./components/SupportHelpDeskHub').then((m) => ({ default: m.SupportHelpDeskHub }))
);
const ModuleResponseViewer = lazy(() =>
  import('./components/ModuleResponseViewer').then((m) => ({ default: m.ModuleResponseViewer }))
);
const InteractiveClassroomView = lazy(() =>
  import('./components/InteractiveClassroomView').then((m) => ({ default: m.InteractiveClassroomView }))
);

declare global {
  interface Window {
    __I365_SECURE_ENCLAVE__?: boolean;
  }
}

const HIDDEN_ADMIN_ROLES: UserRole[] = ['admin', 'cheal_hub', 'ilearnit_security', 'deployment'];

const PortalLoadingFallback: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-3" role="status" aria-live="polite">
    <div className="w-8 h-8 rounded-full border-2 border-[#0B1D3A] dark:border-blue-400 border-t-transparent animate-spin mx-auto" />
    <p className="text-xs font-sora font-semibold text-slate-600 dark:text-slate-300">
      Loading learning workspace (optimized for 3G)...
    </p>
  </div>
);

const isServerVerifiedEnclave = (): boolean => {
  try {
    return typeof window !== 'undefined' && window.__I365_SECURE_ENCLAVE__ === true;
  } catch {
    return false;
  }
};

export default function App() {
  const [currentRole, setCurrentRole] = useState<UserRole>('hub');
  const [isPrivateAdminLogsRoute, setIsPrivateAdminLogsRoute] = useState<boolean>(() => isServerVerifiedEnclave());
  const [isStandaloneMode, setIsStandaloneMode] = useState<boolean>(false);
  const [initialModuleResponseId, setInitialModuleResponseId] = useState<string | undefined>(undefined);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [userSignedIn, setUserSignedIn] = useState<boolean>(() => Boolean(getActiveRegisteredSession()));
  const [accountRole, setAccountRole] = useState<'student' | 'teacher' | 'parent'>(
    () => getActiveRegisteredSession()?.role || 'student'
  );
  const [teacherOpenCreateClass, setTeacherOpenCreateClass] = useState(false);
  const [jambQuickSample, setJambQuickSample] = useState(false);
  const [userName, setUserName] = useState<string>(() => getActiveRegisteredSession()?.name || 'Guest Learner');
  const [activeStudent, setActiveStudent] = useState<StudentDetail>(() => {
    const activeSession = getActiveRegisteredSession();
    if (activeSession) {
      const matched = getRegisteredUsers().find(
        (u) => u.id === activeSession.userId || u.studentId === activeSession.studentId
      );
      if (matched) return userToStudentDetail(matched);
      return {
        ...CURRENT_STUDENT_PROFILE,
        id: activeSession.userId,
        studentId: activeSession.studentId,
        name: activeSession.name,
        gradeLevel: activeSession.gradeLevel,
      };
    }
    return CURRENT_STUDENT_PROFILE;
  });
  const [announcements, setAnnouncements] = useState<Announcement[]>(INITIAL_ANNOUNCEMENTS);
  const [liveClassrooms, setLiveClassrooms] = useState<ClassroomSession[]>([]);
  const [activeClassroomId, setActiveClassroomId] = useState<string | null>(null);
  const [activeClassroomRole, setActiveClassroomRole] = useState<'teacher' | 'student'>('student');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Active administrative session state (used exclusively when inside verified private enclave)
  const [active3FASession, setActive3FASession] = useState<Admin3FASession | null>(() => getActive3FAClearance());

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const refreshClassrooms = useCallback(async () => {
    try {
      const list = await fetchClassrooms();
      setLiveClassrooms(list);
    } catch {
      // Non-blocking fallback
    }
  }, []);

  useEffect(() => {
    const syncFromUrl = () => {
      try {
        const privateRoute = isServerVerifiedEnclave();
        setIsPrivateAdminLogsRoute(privateRoute);
        if (privateRoute) return;

        // Direct shared classroom link: /classroom/:roomId or ?classroom=:roomId
        const pathMatch = window.location.pathname.match(/^\/classroom\/([a-zA-Z0-9_-]+)/);
        const params = new URLSearchParams(window.location.search);
        const roomParam = pathMatch?.[1] || params.get('classroom');
        if (roomParam) {
          setActiveClassroomId(roomParam);
          setActiveClassroomRole(params.get('role') === 'teacher' ? 'teacher' : 'student');
          return;
        }
        setActiveClassroomId(null);

        const hubParam = params.get('hub') as UserRole | null;
        const modeParam = params.get('mode');
        const moduleParam = params.get('module');

        if (modeParam === 'standalone') {
          setIsStandaloneMode(true);
        }
        if (moduleParam) {
          setInitialModuleResponseId(moduleParam);
        }
        if (hubParam && !HIDDEN_ADMIN_ROLES.includes(hubParam)) {
          setCurrentRole(hubParam);
        } else if (window.location.hash) {
          const rawHash = window.location.hash.replace('#', '');
          if (rawHash && rawHash !== '/admin-logs') {
            const hashRole = rawHash as UserRole;
            if (!HIDDEN_ADMIN_ROLES.includes(hashRole)) {
              setCurrentRole(hashRole);
            }
          }
        }
      } catch {
        // Fallback gracefully
      }
    };

    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  // Load classrooms & subscribe to real-time WebSocket classroom invite/update notifications
  useEffect(() => {
    if (isPrivateAdminLogsRoute) return;
    refreshClassrooms();
    const unsubscribe = subscribeClassroomNotifications((evt) => {
      refreshClassrooms();
      if (evt.type === 'classroom:invited' && evt.classroom) {
        const room = evt.classroom;
        showToast(`Live Class Invite: "${room.title}" (${room.gradeLevel}) from ${room.teacherName}`);
      }
    });
    return unsubscribe;
  }, [isPrivateAdminLogsRoute, refreshClassrooms]);

  useEffect(() => {
    const initialTheme = getInitialTheme();
    applyTheme(initialTheme);

    const activeSession = getActiveRegisteredSession();
    if (activeSession) {
      setUserSignedIn(true);
      setAccountRole(activeSession.role);
      setUserName(activeSession.name);
      const matched = getRegisteredUsers().find(
        (u) => u.id === activeSession.userId || u.studentId === activeSession.studentId
      );
      if (matched) {
        setActiveStudent(userToStudentDetail(matched));
        syncDeviceHeartbeatToServer(matched);
      }
    }
  }, []);

  useEffect(() => {
    setActive3FASession(getActive3FAClearance());
    const unsub = subscribeAdminSession(() => {
      setActive3FASession(getActive3FAClearance());
    });
    return unsub;
  }, [currentRole]);

  const isCurrentUserJamb = userSignedIn && accountRole === 'student' && isJambUser(activeStudent);
  const currentUserId = activeStudent?.id || activeStudent?.studentId || 'st-101';
  const activeClassroomInviteCount = liveClassrooms.filter(
    (room) =>
      room.status !== 'ended' &&
      isClassroomVisibleToStudent(room, {
        id: activeStudent?.id,
        studentId: activeStudent?.studentId,
        name: userSignedIn ? userName : activeStudent?.name,
        gradeLevel: activeStudent?.gradeLevel,
        department: activeStudent?.department,
        isJambCandidate: activeStudent?.isJambCandidate,
        jambSubjects: activeStudent?.jambSubjects,
      })
  ).length;
  const unreadAnnouncementsCount =
    announcements.filter((a) => !a.readBy.includes(currentUserId)).length +
    activeClassroomInviteCount;

  const handleUpdateUserAvatar = (newAvatar: string) => {
    setActiveStudent((prev) => {
      const updated = { ...prev, avatar: newAvatar };
      updateUserProfile(prev.id, { avatar: newAvatar });
      saveActiveRegisteredSession({
        id: updated.id,
        studentId: updated.studentId,
        name: userName,
        role: accountRole,
        gradeLevel: updated.gradeLevel,
        avatar: newAvatar,
        department: updated.department,
        isJambCandidate: updated.isJambCandidate,
        jambSubjects: updated.jambSubjects,
      });
      syncDeviceHeartbeatToServer({ ...updated, name: userName, role: accountRole });
      return updated;
    });
    showToast('Profile photo updated across your account.');
  };

  const handleJoinClassroom = (roomId: string, role?: 'teacher' | 'student') => {
    const resolvedRole = role || (currentRole === 'teacher' ? 'teacher' : 'student');
    setActiveClassroomRole(resolvedRole);
    setActiveClassroomId(roomId);
    try {
      window.history.pushState({ classroom: roomId }, '', `/classroom/${encodeURIComponent(roomId)}`);
    } catch {
      // Ignored in sandboxed iframes
    }
  };

  const handleExitClassroom = () => {
    setActiveClassroomId(null);
    refreshClassrooms();
    try {
      window.history.pushState({}, '', '/');
    } catch {
      // Ignored in sandboxed iframes
    }
  };

  const handleRoleSelection = (
    role: UserRole,
    options?: { openCreateClass?: boolean; quickSample?: boolean }
  ) => {
    // Public site never exposes or navigates to hidden administrative roles
    if (HIDDEN_ADMIN_ROLES.includes(role)) {
      setCurrentRole('hub');
      return;
    }

    setTeacherOpenCreateClass(Boolean(options?.openCreateClass));
    setJambQuickSample(Boolean(options?.quickSample));
    setCurrentRole(role);

    try {
      const url = new URL(window.location.href);
      url.searchParams.set('hub', role);
      if (isStandaloneMode) {
        url.searchParams.set('mode', 'standalone');
      }
      window.history.pushState({ role }, '', url.toString());
    } catch {
      // Ignored in sandboxed iframes
    }
  };

  const handleOpenSeparatePage = (role: UserRole) => {
    if (HIDDEN_ADMIN_ROLES.includes(role)) return;
    try {
      const url = `${window.location.origin}${window.location.pathname}?hub=${role}&mode=standalone`;
      window.open(url, '_blank', 'noopener,noreferrer');
      showToast(`Opened ${role.toUpperCase()} in separate workstation window.`);
    } catch {
      showToast(`Launching separate page for ${role}...`);
    }
  };

  const handleOpenModuleResponses = (moduleKey?: string) => {
    if (moduleKey) {
      setInitialModuleResponseId(moduleKey);
    }
    handleRoleSelection('module_responses');
  };

  const handleMarkAnnouncementRead = (id: string) => {
    setAnnouncements((prev) =>
      prev.map((a) =>
        a.id === id && !a.readBy.includes(currentUserId)
          ? { ...a, readBy: [...a.readBy, currentUserId] }
          : a
      )
    );
  };

  const handleMarkAllAnnouncementsRead = () => {
    setAnnouncements((prev) =>
      prev.map((a) =>
        a.readBy.includes(currentUserId)
          ? a
          : { ...a, readBy: [...a.readBy, currentUserId] }
      )
    );
    showToast('All announcements marked as read');
  };

  const handleDeleteAnnouncement = (id: string) => {
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
    showToast('Announcement deleted');
  };

  const handleAddAnnouncement = (newA: Omit<Announcement, 'id' | 'createdAt' | 'readBy'>) => {
    const item: Announcement = {
      ...newA,
      id: `ann-${Date.now()}`,
      timestamp: 'Just now',
      createdAt: Date.now(),
      readBy: [],
    };
    setAnnouncements((prev) => [item, ...prev]);
    showToast(`Published announcement: "${item.title}"`);
  };

  const handleSignInSuccess = (role: UserRole, signedInName?: string, studentDetail?: StudentDetail) => {
    const resolvedAccountRole: 'student' | 'teacher' | 'parent' =
      role === 'teacher' || role === 'parent' ? role : 'student';
    setUserSignedIn(true);
    setAccountRole(resolvedAccountRole);
    setAuthModalOpen(false);
    if (signedInName) {
      setUserName(signedInName);
    }
    if (studentDetail) {
      setActiveStudent(studentDetail);
      saveActiveRegisteredSession({
        id: studentDetail.id,
        studentId: studentDetail.studentId,
        name: studentDetail.name,
        role: resolvedAccountRole,
        gradeLevel: studentDetail.gradeLevel,
        avatar: studentDetail.avatar,
        department: studentDetail.department,
        isJambCandidate: studentDetail.isJambCandidate,
        jambSubjects: studentDetail.jambSubjects,
      });
      syncDeviceHeartbeatToServer({ ...studentDetail, role: resolvedAccountRole });
    }
    setCurrentRole(resolvedAccountRole);
    showToast(`Signed in successfully as ${resolvedAccountRole.toUpperCase()}!`);
  };

  const handleLoginSuccess = (roleOrDetail?: UserRole | Partial<StudentDetail>, detailArg?: Partial<StudentDetail>) => {
    const resolvedRole: UserRole = typeof roleOrDetail === 'string' ? roleOrDetail : 'student';
    const resolvedAccountRole: 'student' | 'teacher' | 'parent' =
      resolvedRole === 'teacher' || resolvedRole === 'parent' ? resolvedRole : 'student';
    const detail: Partial<StudentDetail> | undefined =
      typeof roleOrDetail === 'string' ? detailArg : roleOrDetail;

    setUserSignedIn(true);
    setAccountRole(resolvedAccountRole);
    if (detail?.name) {
      setUserName(detail.name);
      const merged: StudentDetail = { ...activeStudent, ...detail };
      setActiveStudent(merged);
      saveActiveRegisteredSession({
        id: merged.id,
        studentId: merged.studentId,
        name: merged.name,
        role: resolvedAccountRole,
        gradeLevel: merged.gradeLevel,
        avatar: merged.avatar,
        department: merged.department,
        isJambCandidate: merged.isJambCandidate,
        jambSubjects: merged.jambSubjects,
      });
      syncDeviceHeartbeatToServer({ ...merged, role: resolvedAccountRole });
    }
    setCurrentRole(resolvedAccountRole);
    showToast(`Welcome back, ${detail?.name || userName}! Offline mode is now unlocked.`);
  };

  const handleSignOut = () => {
    clearActiveRegisteredSession();
    setUserSignedIn(false);
    setAccountRole('student');
    revoke3FAClearance();
    setActive3FASession(null);
    setCurrentRole('hub');
    showToast('Signed out of registered session');
  };

  const exitPrivateAdminLogsRoute = () => {
    try {
      window.location.href = '/';
    } catch {
      setIsPrivateAdminLogsRoute(false);
      setCurrentRole('hub');
    }
  };

  const canAccessPortal = userSignedIn;

  if (isPrivateAdminLogsRoute) {
    return (
      <div className="min-h-screen bg-[#071120] text-slate-100 font-sans">
        <AdminRestrictionGuard
          targetRole="admin"
          portalTitle="Private Administrative Backend Logs & Registry Monitor"
          onClearanceGranted={(session) => {
            setActive3FASession(session);
            showToast(`Administrative clearance verified for ${session.adminName}`);
          }}
          onReturnToHub={exitPrivateAdminLogsRoute}
        >
          <Suspense fallback={<PortalLoadingFallback />}>
            <AdminBackendLogsPortal
              adminSession={active3FASession}
              onExitToPublic={exitPrivateAdminLogsRoute}
            />
          </Suspense>
        </AdminRestrictionGuard>

        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-[#0B1D3A] text-white px-5 py-3 rounded-2xl shadow-2xl border border-blue-500/40 text-xs font-semibold flex items-center gap-2.5"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    );
  }

  // Dedicated full-screen Live 1-on-1 Interactive Classroom (/classroom/:roomId)
  // Directly accessible by both teachers and invited students via shared link
  if (activeClassroomId) {
    return (
      <div className="min-h-screen bg-[#071120] text-slate-100 font-sans">
        <Suspense fallback={<PortalLoadingFallback />}>
          <InteractiveClassroomView
            roomId={activeClassroomId}
            defaultUser={{
              id: userSignedIn ? currentUserId : undefined,
              name: userSignedIn ? userName : '',
              role: activeClassroomRole,
              gradeLevel: activeStudent?.gradeLevel || 'JSS2',
            }}
            onExit={handleExitClassroom}
            onRoomEnded={() => {
              refreshClassrooms();
              showToast('Classroom session has ended.');
            }}
          />
        </Suspense>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#071120] text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-blue-500 selection:text-white transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[#0B1D3A] focus:text-white focus:px-4 focus:py-2 focus:rounded-xl focus:font-bold focus:text-xs"
      >
        Skip to main content
      </a>

      {/* Offline & 3G Connection Status Banner */}
      <OfflineBanner />

      {/* Global Brand Header */}
      <Header
        currentRole={currentRole}
        onSelectRole={(r) => handleRoleSelection(r)}
        userSignedIn={userSignedIn}
        userName={userName}
        userRole={accountRole}
        userAvatar={activeStudent?.avatar}
        isJambCandidate={isCurrentUserJamb}
        onOpenAuthModal={() => setAuthModalOpen(true)}
        onSignOut={handleSignOut}
        unreadAnnouncementsCount={unreadAnnouncementsCount}
        onOpenAnnouncements={() => {
          if (!canAccessPortal) {
            setAuthModalOpen(true);
          } else {
            handleRoleSelection(accountRole);
          }
        }}
      />

      {/* Secondary Page-to-Page Navigation Bar (Inner workspace pages only) */}
      {currentRole !== 'hub' && currentRole !== 'login' && currentRole !== 'register' && (
        <HubNavigationHeader
          currentRole={currentRole}
          onNavigateRole={(r) => handleRoleSelection(r)}
          onOpenSeparatePage={handleOpenSeparatePage}
          onOpenModuleResponses={handleOpenModuleResponses}
          isStandaloneMode={isStandaloneMode}
          userSignedIn={userSignedIn}
          userRole={accountRole}
          isJambCandidate={isCurrentUserJamb}
        />
      )}

      {/* Quick Command Palette / Page Navigator Drawer */}
      <SwiftPageNavigator
        currentRole={currentRole}
        onNavigate={(r) => handleRoleSelection(r)}
        userSignedIn={userSignedIn}
      />

      {/* Main App Canvas */}
      <main id="main-content" className="flex-1 relative z-10 pb-12">
        {currentRole === 'login' && (
          <LoginPage
            onLoginSuccess={handleLoginSuccess}
            onNavigateToHub={() => handleRoleSelection('hub')}
            onNavigateToRegister={() => handleRoleSelection('register')}
          />
        )}

        {currentRole === 'register' && (
          <RegistrationPage
            onRegistrationComplete={handleLoginSuccess}
            onNavigateToLogin={() => handleRoleSelection('login')}
            onNavigateToHub={() => handleRoleSelection('hub')}
          />
        )}

        {currentRole === 'hub' && (
          <RoleHub
            onSelectRole={handleRoleSelection}
            userSignedIn={userSignedIn}
            userRole={accountRole}
            isJambCandidate={isCurrentUserJamb}
          />
        )}

        <Suspense fallback={<PortalLoadingFallback />}>
          {/* Dedicated Open No-Sign-Up 60-Second Lesson & JAMB Preview Page */}
          {currentRole === 'free_preview' && (
            <NoSignupPreviewPage
              onNavigateToRegister={() => handleRoleSelection('register')}
              onNavigateToLogin={() => handleRoleSelection('login')}
              onBack={() => handleRoleSelection('hub')}
            />
          )}

          {/* Strict Registration Gate: No full portal access without server website registration/sign-in */}
          {!canAccessPortal &&
          currentRole !== 'hub' &&
          currentRole !== 'free_preview' &&
          currentRole !== 'login' &&
          currentRole !== 'register' ? (
            <AuthGuardNotice
              targetRole={currentRole}
              onNavigateToAuth={() => handleRoleSelection('login')}
              onNavigateToRegister={() => handleRoleSelection('register')}
              onOpenFreePreview={() => handleRoleSelection('free_preview')}
            />
          ) : canAccessPortal ? (
            <>
              {currentRole === 'jamb_driller' && (
                isCurrentUserJamb ? (
                  <JAMBTestDriller
                    studentName={userName}
                    initialQuickSample={jambQuickSample}
                    onBack={() => handleRoleSelection('student')}
                  />
                ) : (
                  <div className="max-w-xl mx-auto px-4 py-16">
                    <div className="bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-700/60 rounded-3xl p-8 text-center space-y-4 shadow-lg">
                      <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 mx-auto flex items-center justify-center text-2xl font-bold">
                        🔒
                      </div>
                      <h2 className="font-sora font-extrabold text-xl text-[#0B1D3A] dark:text-white">
                        JAMB Test Driller Is Restricted
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        JAMB Test Driller is exclusively available to registered <strong>JAMB candidates</strong>. Your active account ({activeStudent?.gradeLevel || accountRole}) has full access to its own class dashboard and subjects.
                      </p>
                      <button
                        type="button"
                        onClick={() => handleRoleSelection(accountRole)}
                        className="px-6 py-3 rounded-2xl bg-[#0B1D3A] dark:bg-blue-600 text-white font-sora font-bold text-xs cursor-pointer"
                      >
                        Return to My {accountRole.charAt(0).toUpperCase() + accountRole.slice(1)} Dashboard
                      </button>
                    </div>
                  </div>
                )
              )}

              {currentRole === 'jss2_math' && (
                <JSS2MathInteractiveStudio
                  onOpenCBT={() => handleRoleSelection('cbt')}
                  onAssignClasswork={(title, weekLabel) => {
                    showToast(`Classwork "${title}" (${weekLabel}) saved to classroom roster!`);
                  }}
                />
              )}

              {currentRole === 'results' && (
                <ResultsHub
                  student={activeStudent}
                  onNavigateRole={(r) => handleRoleSelection(r)}
                />
              )}

              {currentRole === 'cgpa' && (
                <CGPACalculatorHub
                  onNavigateRole={(r) => handleRoleSelection(r)}
                />
              )}

              {currentRole === 'support' && (
                <SupportHelpDeskHub
                  onNavigateRole={(r) => handleRoleSelection(r)}
                />
              )}

              {currentRole === 'study_hub' && (
                <StudentStudyHub
                  currentStudent={activeStudent}
                  onNavigateRole={(r) => handleRoleSelection(r)}
                />
              )}

              {currentRole === 'module_responses' && (
                <ModuleResponseViewer
                  initialModuleId={initialModuleResponseId}
                  onNavigateToHub={(r) => handleRoleSelection(r)}
                  onClose={() => handleRoleSelection('hub')}
                />
              )}

              {currentRole === 'cbt' && (
                <CBTExamInterface
                  currentUser={{
                    name: userName,
                    studentId: activeStudent?.studentId || activeStudent?.id,
                    classGrade: activeStudent?.gradeLevel,
                    role: accountRole,
                  }}
                  onClose={() => handleRoleSelection(accountRole)}
                />
              )}

              {currentRole === 'cyber_security' && (
                <CyberSecurityExplorer
                  onBack={() => handleRoleSelection(accountRole)}
                  currentUser={{
                    name: userName,
                    role: accountRole,
                    studentId: activeStudent?.studentId || activeStudent?.id,
                    classGrade: activeStudent?.gradeLevel,
                  }}
                />
              )}

              {currentRole === 'jss_math' && (
                <JSSAllSubjectsExplorer
                  onAssignToClass={(subjectTitle, level) => {
                    showToast(`Assigned "${subjectTitle}" (${level}) to JSS classroom roster!`);
                    handleRoleSelection(accountRole);
                  }}
                />
              )}

              {currentRole === 'student' && (
                accountRole === 'student' ? (
                  <StudentPortal
                    student={activeStudent}
                    courses={INITIAL_STUDENT_COURSES}
                    assignments={INITIAL_ASSIGNMENTS}
                    quizQuestions={SAMPLE_QUIZ_QUESTIONS}
                    announcements={announcements}
                    onMarkAnnouncementRead={handleMarkAnnouncementRead}
                    onMarkAllAnnouncementsRead={handleMarkAllAnnouncementsRead}
                    onDeleteAnnouncement={handleDeleteAnnouncement}
                    onAddAnnouncement={handleAddAnnouncement}
                    onNavigateRole={(r) => handleRoleSelection(r)}
                    liveClassrooms={liveClassrooms}
                    onJoinClassroom={handleJoinClassroom}
                    onUpdateAvatar={handleUpdateUserAvatar}
                  />
                ) : (
                  <div className="max-w-xl mx-auto px-4 py-16">
                    <div className="bg-white dark:bg-slate-900 border border-rose-300 dark:border-rose-800 rounded-3xl p-8 text-center space-y-4 shadow-lg">
                      <h2 className="font-sora font-extrabold text-xl text-[#0B1D3A] dark:text-white">
                        Role Access Restricted
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        You are signed in as a <strong>{accountRole}</strong>. Only registered student accounts can open the Student Dashboard.
                      </p>
                      <button
                        type="button"
                        onClick={() => handleRoleSelection(accountRole)}
                        className="px-6 py-3 rounded-2xl bg-[#0B1D3A] dark:bg-blue-600 text-white font-sora font-bold text-xs cursor-pointer"
                      >
                        Go to My {accountRole.charAt(0).toUpperCase() + accountRole.slice(1)} Portal
                      </button>
                    </div>
                  </div>
                )
              )}

              {currentRole === 'teacher' && (
                accountRole === 'teacher' ? (
                  <TeacherPortal
                    classes={INITIAL_CLASSES}
                    students={SAMPLE_STUDENTS}
                    announcements={announcements}
                    onAddAnnouncement={handleAddAnnouncement}
                    onMarkAnnouncementRead={handleMarkAnnouncementRead}
                    onMarkAllAnnouncementsRead={handleMarkAllAnnouncementsRead}
                    onDeleteAnnouncement={handleDeleteAnnouncement}
                    onNavigateRole={(r) => handleRoleSelection(r)}
                    initialOpenCreateClass={teacherOpenCreateClass}
                    liveClassrooms={liveClassrooms}
                    onJoinClassroom={handleJoinClassroom}
                    onClassroomsChange={refreshClassrooms}
                    teacherProfile={{
                      id: activeStudent?.id,
                      name: userName,
                      avatar: activeStudent?.avatar,
                      gradeLevel: activeStudent?.gradeLevel,
                    }}
                    onUpdateAvatar={handleUpdateUserAvatar}
                  />
                ) : (
                  <div className="max-w-xl mx-auto px-4 py-16">
                    <div className="bg-white dark:bg-slate-900 border border-rose-300 dark:border-rose-800 rounded-3xl p-8 text-center space-y-4 shadow-lg">
                      <h2 className="font-sora font-extrabold text-xl text-[#0B1D3A] dark:text-white">
                        Educators Only
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        You are signed in as a <strong>{accountRole}</strong>. The Teacher Portal is restricted to registered educators.
                      </p>
                      <button
                        type="button"
                        onClick={() => handleRoleSelection(accountRole)}
                        className="px-6 py-3 rounded-2xl bg-[#0B1D3A] dark:bg-blue-600 text-white font-sora font-bold text-xs cursor-pointer"
                      >
                        Go to My {accountRole.charAt(0).toUpperCase() + accountRole.slice(1)} Portal
                      </button>
                    </div>
                  </div>
                )
              )}

              {currentRole === 'parent' && (
                accountRole === 'parent' ? (
                  <ParentPortal
                    child={activeStudent}
                    notes={INITIAL_TEACHER_NOTES}
                    parentAvatar={activeStudent?.avatar}
                    parentName={userName}
                    onUpdateAvatar={handleUpdateUserAvatar}
                  />
                ) : (
                  <div className="max-w-xl mx-auto px-4 py-16">
                    <div className="bg-white dark:bg-slate-900 border border-rose-300 dark:border-rose-800 rounded-3xl p-8 text-center space-y-4 shadow-lg">
                      <h2 className="font-sora font-extrabold text-xl text-[#0B1D3A] dark:text-white">
                        Parents &amp; Guardians Only
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        You are signed in as a <strong>{accountRole}</strong>. The Parent Portal is restricted to registered parents and guardians.
                      </p>
                      <button
                        type="button"
                        onClick={() => handleRoleSelection(accountRole)}
                        className="px-6 py-3 rounded-2xl bg-[#0B1D3A] dark:bg-blue-600 text-white font-sora font-bold text-xs cursor-pointer"
                      >
                        Go to My {accountRole.charAt(0).toUpperCase() + accountRole.slice(1)} Portal
                      </button>
                    </div>
                  </div>
                )
              )}
            </>
          ) : null}
        </Suspense>
      </main>

      {/* Persistent Bottom Line Newsline Animated Notification Ticker */}
      <AnnouncementNewslineTicker
        announcements={announcements}
        currentUserId={currentUserId}
        onMarkRead={handleMarkAnnouncementRead}
        onNavigateRole={(r) => handleRoleSelection(r)}
      />

      {/* Authentication Modal */}
      <SignInModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSignInSuccess={handleSignInSuccess}
        onNavigateToRegister={() => {
          setAuthModalOpen(false);
          handleRoleSelection('register');
        }}
      />

      {/* Global Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 left-1/2 -translate-x-1/2 z-50 bg-[#0B1D3A] text-white px-5 py-3 rounded-2xl shadow-2xl border border-blue-500/40 text-xs font-semibold flex items-center gap-2.5 animate-fadeIn backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Footer */}
      <Footer onSelectRole={(r) => handleRoleSelection(r)} />
    </div>
  );
}
