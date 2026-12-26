import React, { useState, useMemo } from 'react';
import { Course, Assignment, StudentDetail, QuizQuestion, Announcement, ClassroomSession, UserRole } from '../types';
import { generateContent } from '../services/api';
import { 
  GraduationCap, BookOpen, Clock, Award, CheckCircle2, Send, Sparkles, 
  AlertCircle, HelpCircle, RefreshCw, ChevronRight, Calculator, Calendar, 
  Timer, Filter, ShieldCheck, Megaphone, Bell, Trash2, FileText, Download, 
  Code, Eye, Check, ArrowRight, Layers, Compass, Star, ChevronDown, Video
} from 'lucide-react';
import { isClassroomVisibleToStudent } from '../services/classroomService';
import { JSSAllSubjectsExplorer } from './JSSAllSubjectsExplorer';
import { WeeklyStudyScheduler } from './WeeklyStudyScheduler';
import { PomodoroTimer } from './PomodoroTimer';
import { CyberSecurityExplorer } from './CyberSecurityExplorer';
import { StudentAnnouncementsBoard } from './StudentAnnouncementsBoard';
import { ConfirmationModal } from './ConfirmationModal';
import { IconicFilterBar } from './IconicFilterBar';
import { PlainTextDocumentModal } from './PlainTextDocumentModal';
import { COURSE_ICON_REGISTRY, getCourseIconInfo, convertToPlainTextDocument } from '../utils/courseIconRegistry';
import { getAcademicLevelCurriculum } from '../utils/academicLevelCurriculum';
import { RecentActivityWidget } from './RecentActivityWidget';
import { RecentDocumentActivity } from '../services/recentActivityService';
import { EDUCATIONAL_DOCUMENTS } from '../data/educationalDocuments';
import { AITransparencyPanel } from './AITransparencyPanel';
import { saveAIOutputRecord } from '../services/aiTransparencyService';
import { PWAInstallButton } from './PWAInstallButton';
import { ProfilePhotoAndPermissions } from './ProfilePhotoAndPermissions';
import {
  extractCanonicalClassLevel,
  getDefaultJambSubjectsForDepartment,
  getDepartmentSubjects,
  getInitials,
  getJssSubjectsForLevel,
  inferDepartmentFromGrade,
  isJambUser,
  isJssClassLevel,
  isSafeAvatarUrl,
  isSssClassLevel,
} from '../services/deviceAndPhotoService';

interface StudentPortalProps {
  student: StudentDetail;
  courses: Course[];
  assignments: Assignment[];
  quizQuestions: QuizQuestion[];
  announcements?: Announcement[];
  onMarkAnnouncementRead?: (id: string) => void;
  onMarkAllAnnouncementsRead?: () => void;
  onDeleteAnnouncement?: (id: string) => void;
  onAddAnnouncement?: (newAnn: Omit<Announcement, 'id' | 'createdAt' | 'readBy'>) => void;
  onNavigateRole?: (role: UserRole) => void;
  liveClassrooms?: ClassroomSession[];
  onJoinClassroom?: (roomId: string, role?: 'teacher' | 'student') => void;
  onUpdateAvatar?: (avatarDataUrl: string) => void;
}

export const StudentPortal: React.FC<StudentPortalProps> = ({
  student,
  courses,
  assignments,
  quizQuestions,
  announcements = [],
  onMarkAnnouncementRead = () => {},
  onMarkAllAnnouncementsRead = () => {},
  onDeleteAnnouncement,
  onAddAnnouncement = () => {},
  onNavigateRole,
  liveClassrooms = [],
  onJoinClassroom,
  onUpdateAvatar,
}) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'announcements' | 'courses' | 'jss-math' | 'cyber-security' | 'study-scheduler' | 'pomodoro' | 'quiz' | 'ai-tutor'>('dashboard');
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<string>('all');
  const [selectedResourceType, setSelectedResourceType] = useState<'all' | 'curriculum' | 'assignments' | 'quizzes' | 'notes'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'plaintext'>('grid');
  
  // Plain Text Document Modal State
  const [plainTextDoc, setPlainTextDoc] = useState<{
    title: string;
    subtitle?: string;
    content: string;
    subjectId?: string;
    docType?: string;
  } | null>(null);

  // AI Tutor state
  const [tutorQuery, setTutorQuery] = useState('');
  const [tutorSubject, setTutorSubject] = useState('Computer Science');
  const [tutorMessages, setTutorMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; time: string }>>([
    {
      sender: 'ai',
      text: `Hello ${student.name}! I am your iLearnit-365 AI Study Companion. How can I help you prepare for CS-301, AP Calculus, or Cybersecurity today?`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [loadingTutor, setLoadingTutor] = useState(false);
  const [showClearTutorModal, setShowClearTutorModal] = useState(false);

  // Quiz State
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [aiQuizExplanation, setAiQuizExplanation] = useState<string | null>(null);
  const [loadingAiExplanation, setLoadingAiExplanation] = useState<boolean>(false);

  // Pending assignment completion state
  const [localAssignments, setLocalAssignments] = useState<Assignment[]>(assignments);

  const canonicalLevel = extractCanonicalClassLevel(student.gradeLevel);
  const isJamb = isJambUser(student);
  const isJss = !isJamb && isJssClassLevel(student.gradeLevel);
  const isSss = !isJamb && isSssClassLevel(student.gradeLevel);
  const studentDept = student.department || inferDepartmentFromGrade(student.gradeLevel);
  const activeJambSubjects =
    student.jambSubjects && student.jambSubjects.length > 0
      ? student.jambSubjects
      : getDefaultJambSubjectsForDepartment(studentDept);
  const trackSubjects = isJamb
    ? activeJambSubjects
    : isSss
      ? getDepartmentSubjects(studentDept)
      : getJssSubjectsForLevel(student.gradeLevel);

  const visibleLiveInvites = useMemo(
    () =>
      liveClassrooms.filter(
        (room) =>
          room.status !== 'ended' &&
          isClassroomVisibleToStudent(room, {
            id: student.id,
            studentId: student.studentId,
            name: student.name,
            gradeLevel: student.gradeLevel,
            department: studentDept,
            isJambCandidate: isJamb,
            jambSubjects: activeJambSubjects,
          })
      ),
    [liveClassrooms, student.id, student.studentId, student.name, student.gradeLevel, studentDept, isJamb, activeJambSubjects]
  );

  const unreadAnnouncementsCount =
    announcements.filter(
      (a) => !a.readBy.includes(student.id || student.studentId || 'st-101')
    ).length + visibleLiveInvites.length;

  // Curriculum areas of learning according to student's academic level
  const studentCurriculum = useMemo(() => {
    return getAcademicLevelCurriculum(student.gradeLevel || 'JSS3');
  }, [student.gradeLevel]);

  // Profile-tailored courses displaying strictly information pertaining to student's profile records
  const profileCourses = useMemo(() => {
    if (student.subjects && student.subjects.length > 0) {
      const enrolled = student.subjects.map(s => s.name.toLowerCase());
      const matched = courses.filter(c => {
        const cTitle = c.title.toLowerCase();
        const cCode = c.code.toLowerCase();
        return enrolled.some(subj => {
          if (subj.includes('calculus')) return cTitle.includes('calculus') || cCode.includes('calc');
          if (subj.includes('math') && !subj.includes('calculus')) {
            return (cTitle.includes('math') || cCode.includes('math')) && !cTitle.includes('calculus');
          }
          if (subj.includes('cyber')) return cTitle.includes('cyber') || cCode.includes('cs');
          if (subj.includes('computer')) return cTitle.includes('computer') || cTitle.includes('cyber') || cCode.includes('cs');
          if (subj.includes('creative') || subj.includes('cca') || subj.includes('arts')) return cTitle.includes('cca') || cTitle.includes('creative');
          if (subj.includes('english') || subj.includes('language')) return cTitle.includes('english') || cCode.includes('eng');
          if (subj.includes('science')) return cTitle.includes('science') || cCode.includes('sci');
          return cTitle.includes(subj) || subj.includes(cTitle);
        });
      });
      if (matched.length > 0) return matched;
    }
    // Tier-level filtering: keep JSS separate from Senior Calculus
    if (studentCurriculum.levelTier === 'junior_secondary') {
      return courses.filter(c => !c.title.toLowerCase().includes('calculus') && !c.code.includes('CALC'));
    }
    return courses;
  }, [courses, student.subjects, studentCurriculum.levelTier]);

  // Profile-tailored assignments
  const profileAssignments = useMemo(() => {
    const allowedCourseIds = new Set<string>(profileCourses.map(c => c.id));
    const allowedTitles = new Set<string>(profileCourses.map(c => c.title.toLowerCase()));
    return localAssignments.filter(a => 
      allowedCourseIds.has(a.courseId) || 
      Array.from(allowedTitles).some((t: string) => a.courseTitle.toLowerCase().includes(t) || t.includes(a.courseTitle.toLowerCase()))
    );
  }, [localAssignments, profileCourses]);

  // Subject-filtered data views with iconic categorization
  const filteredCourses = selectedSubjectFilter === 'all'
    ? profileCourses
    : profileCourses.filter((c) => {
        const iconInfo = getCourseIconInfo(c.title + ' ' + c.code);
        return iconInfo.id.toLowerCase() === selectedSubjectFilter.toLowerCase() ||
               c.title.toLowerCase().includes(selectedSubjectFilter.toLowerCase()) ||
               c.code.toLowerCase().includes(selectedSubjectFilter.toLowerCase());
      });

  const filteredAssignments = selectedSubjectFilter === 'all'
    ? profileAssignments
    : profileAssignments.filter((a) => {
        const iconInfo = getCourseIconInfo(a.courseTitle);
        return iconInfo.id.toLowerCase() === selectedSubjectFilter.toLowerCase() ||
               a.courseTitle.toLowerCase().includes(selectedSubjectFilter.toLowerCase());
      });

  const handleOpenPlainTextDoc = (item: any, type: 'course' | 'assignment' | 'topic' | 'quiz' | 'cyber') => {
    const doc = convertToPlainTextDocument(item, type);
    setPlainTextDoc(doc);
  };

  const handleOpenRecentDocument = (recentDoc: RecentDocumentActivity) => {
    const fullDoc = EDUCATIONAL_DOCUMENTS.find(d => d.id === recentDoc.id);
    if (fullDoc) {
      const formattedContent = `${fullDoc.title}\n${fullDoc.subtitle || ''}\nAuthor: ${fullDoc.author} (${fullDoc.authorTitle || ''})\nGrade Level: ${fullDoc.gradeLevel || ''}\nPublished: ${fullDoc.publishedDate || ''}\n\n` +
        fullDoc.sections.map(s => `--- ${s.heading} ---\n${s.content}\n${s.callout ? `[${s.callout.title}]: ${s.callout.body}\n` : ''}`).join('\n\n');
      setPlainTextDoc({
        title: fullDoc.title,
        subtitle: `${fullDoc.subjectName} • ${fullDoc.readingTimeMinutes} min read`,
        content: formattedContent,
        subjectId: fullDoc.subjectId,
        docType: fullDoc.category,
      });
    } else {
      setPlainTextDoc({
        title: recentDoc.title,
        subtitle: recentDoc.subtitle || recentDoc.subjectName,
        content: `DOCUMENT: ${recentDoc.title}\nSubject: ${recentDoc.subjectName}\nCategory: ${recentDoc.category || 'Curriculum Reference'}\nOpened At: ${recentDoc.openedAt}\n\nDetailed curriculum content for ${recentDoc.title} is verified and active for ${student.name}.`,
        subjectId: recentDoc.subjectId,
        docType: recentDoc.category,
      });
    }
  };

  const fetchAiExplanationForQuiz = async (qIndex: number, chosenOptionIdx: number) => {
    const q = quizQuestions[qIndex];
    if (!q) return;

    const isCorrect = chosenOptionIdx === q.correctAnswer;
    const chosenOptionText = q.options[chosenOptionIdx];
    const correctOptionText = q.options[q.correctAnswer];

    setLoadingAiExplanation(true);
    setAiQuizExplanation(null);

    try {
      const systemInstruction = `You are an expert, encouraging AI Tutor on iLearnit-365. ${
        isCorrect
          ? 'The student answered the quiz question correctly. Provide a brief 1-2 sentence reinforcement explaining why this principle works.'
          : 'The student selected an INCORRECT answer on a quiz. Provide an immediate, helpful breakdown explaining why their selected option is wrong or what common mistake leads to it, and explain step-by-step how to reach the correct answer.'
      }`;

      const prompt = `Question: "${q.question}"
Option Selected by Student: "${chosenOptionText}" (${isCorrect ? 'CORRECT' : 'INCORRECT'})
Correct Answer Option: "${correctOptionText}"
Standard Reference Note: "${q.explanation}"

${
  isCorrect
    ? 'Highlight key insights and reinforce the core concept in 2 short sentences.'
    : `Please provide an immediate AI breakdown:
1. Explain specifically why option "${chosenOptionText}" is incorrect and the common misconception behind choosing it.
2. Provide step-by-step mathematical/logical reasoning on how to arrive at the correct answer "${correctOptionText}".`
}
Keep the response clear, encouraging, direct, and under 4 concise sentences.`;

      const res = await generateContent({
        prompt,
        systemInstruction,
        temperature: 0.4,
      });

      const responseText = res.text || 'Unable to generate AI explanation at this moment.';
      setAiQuizExplanation(responseText);
      saveAIOutputRecord({
        contextKey: `quiz-diag-${q.id}`,
        sourceFeature: 'Quiz Diagnostic',
        subject: student.gradeLevel || 'General',
        promptSummary: q.question,
        aiResponse: responseText,
        modelUsed: 'Gemini Flash + Curriculum Rubric',
        methodology: `Compared selected option ("${chosenOptionText}") with correct answer ("${correctOptionText}") and syllabus reference.`,
        groundingSources: ['iLearnit-365 Practice Question Bank', 'Curriculum Reference Explanation'],
        createdByUser: student.name,
      });
    } catch (err) {
      console.error('Error getting AI quiz explanation:', err);
      setAiQuizExplanation(
        `Immediate AI Analysis: Option "${chosenOptionText}" is incorrect. The correct answer is "${correctOptionText}". See the standard explanation below for details.`
      );
    } finally {
      setLoadingAiExplanation(false);
    }
  };

  const handleSendTutorMessage = async () => {
    if (!tutorQuery.trim() || loadingTutor) return;

    const userText = tutorQuery.trim();
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setTutorQuery('');
    
    setTutorMessages((prev) => [...prev, { sender: 'user', text: userText, time: timeStr }]);
    setLoadingTutor(true);

    const systemPrompt = `You are an encouraging, expert high school / early college AI Tutor specializing in ${tutorSubject}. Explain concepts step-by-step with clear examples.`;
    
    const result = await generateContent({
      prompt: `Subject context: ${tutorSubject}.\nStudent question: ${userText}`,
      systemInstruction: systemPrompt,
      temperature: 0.5,
    });

    saveAIOutputRecord({
      contextKey: `student-tutor-${tutorSubject.toLowerCase().replace(/\s+/g, '-')}-${tutorMessages.length}`,
      sourceFeature: 'AI Study Tutor',
      subject: tutorSubject,
      promptSummary: userText,
      aiResponse: result.text,
      modelUsed: 'Gemini Flash + Subject Syllabus Grounding',
      methodology: `Applied step-by-step tutoring instruction scoped to ${tutorSubject} for ${student.gradeLevel}.`,
      groundingSources: [`${tutorSubject} Course Outline`, studentCurriculum.levelTitle],
      createdByUser: student.name,
    });

    setTutorMessages((prev) => [
      ...prev,
      {
        sender: 'ai',
        text: result.text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setLoadingTutor(false);
  };

  const handleQuizAnswer = (optionIdx: number) => {
    if (quizSubmitted) return;
    setSelectedOption(optionIdx);
  };

  const submitQuizQuestion = () => {
    if (selectedOption === null) return;
    setQuizSubmitted(true);
    const isCorrect = selectedOption === quizQuestions[quizIndex].correctAnswer;
    if (isCorrect) {
      setQuizScore((prev) => prev + 1);
    }
    fetchAiExplanationForQuiz(quizIndex, selectedOption);
  };

  const nextQuizQuestion = () => {
    if (quizIndex < quizQuestions.length - 1) {
      setQuizIndex(quizIndex + 1);
      setSelectedOption(null);
      setQuizSubmitted(false);
      setAiQuizExplanation(null);
      setLoadingAiExplanation(false);
    }
  };

  const markAssignmentDone = (assignmentId: string) => {
    setLocalAssignments((prev) =>
      prev.map((a) => (a.id === assignmentId ? { ...a, status: 'submitted' as const } : a))
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Student Welcome Header */}
      <div className="bg-white border border-[#D8DFEA] rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="relative shrink-0">
            {isSafeAvatarUrl(student.avatar) ? (
              <img
                src={student.avatar}
                alt={student.name}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-[#2F6FE0] shadow-md"
              />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-[#0B1D3A] text-white font-sora font-extrabold text-xl flex items-center justify-center border-2 border-[#2F6FE0] shadow-md">
                {getInitials(student.name)}
              </div>
            )}
            <button
              type="button"
              onClick={() => setShowPhotoModal((v) => !v)}
              title="Update photo & device permissions"
              className="mt-1 w-full text-[10px] font-bold text-blue-700 hover:underline cursor-pointer text-center"
            >
              Photo / Perms
            </button>
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-sora font-bold text-2xl text-[#0B1D3A]">{student.name}</h2>
              <span className="bg-[#2F6FE0]/10 text-[#2F6FE0] text-xs font-semibold px-2.5 py-0.5 rounded-full border border-[#2F6FE0]/20">
                {student.gradeLevel}
              </span>
              {(isSss || isJamb) && (
                <span className="bg-emerald-50 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full border border-emerald-200">
                  {studentDept} Dept
                </span>
              )}
              {isJamb && (
                <span className="bg-amber-100 text-amber-900 text-xs font-black px-2.5 py-0.5 rounded-full border border-amber-300">
                  JAMB Owner Mode
                </span>
              )}
            </div>
            <p className="text-xs text-[#5B6A88] mt-1 flex flex-wrap items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#2F6FE0]" />
              {isJamb ? 'JAMB Candidate Portal' : isSss ? `Senior Secondary (${studentDept})` : 'Junior Secondary Student'} • ID: {student.studentId || student.id}
              <span className="bg-blue-50 text-blue-800 text-[11px] font-mono font-bold px-2 py-0.5 rounded border border-blue-200">
                Access PIN: {student.pin || '8842'}
              </span>
            </p>
            <div className="flex flex-wrap items-center gap-2 mt-3">
              {isJss && (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveTab('jss-math')}
                    className="bg-[#0B1D3A] hover:bg-[#132C54] text-white font-sora font-bold text-xs px-4 py-2 rounded-xl transition cursor-pointer inline-flex items-center gap-1.5 shadow-xs"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-amber-300" />
                    <span>{canonicalLevel} Subjects</span>
                  </button>
                  {onNavigateRole && (
                    <button
                      type="button"
                      onClick={() => onNavigateRole('jss2_math')}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-sora font-bold text-xs px-4 py-2 rounded-xl transition cursor-pointer inline-flex items-center gap-1.5 shadow-xs"
                    >
                      <Calculator className="w-3.5 h-3.5" />
                      <span>JSS2 Math Studio</span>
                    </button>
                  )}
                </>
              )}
              {isSss && (
                <button
                  type="button"
                  onClick={() => onNavigateRole?.('cbt')}
                  className="bg-[#0B1D3A] hover:bg-[#132C54] text-white font-sora font-bold text-xs px-4 py-2 rounded-xl transition cursor-pointer inline-flex items-center gap-1.5 shadow-xs"
                >
                  <BookOpen className="w-3.5 h-3.5 text-amber-300" />
                  <span>{canonicalLevel} {studentDept} CBT</span>
                </button>
              )}
              {isJamb && onNavigateRole && (
                <button
                  type="button"
                  onClick={() => onNavigateRole('jamb_driller')}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-sora font-bold text-xs px-4 py-2 rounded-xl transition cursor-pointer inline-flex items-center gap-1.5 shadow-xs"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>Launch JAMB Test Driller (2000–2025)</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onNavigateRole?.('cbt')}
                className="bg-cyan-600 hover:bg-cyan-700 text-white font-sora font-bold text-xs px-4 py-2 rounded-xl transition cursor-pointer inline-flex items-center gap-1.5 shadow-xs"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>CBT Exam Gate (ID)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap items-center gap-1.5 bg-[#ECF0F6] p-1.5 rounded-2xl border border-[#D8DFEA] w-full md:w-auto">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'dashboard'
                ? 'bg-[#2F6FE0] text-white shadow-sm'
                : 'text-[#4C5A75] hover:text-[#0B1D3A]'
            }`}
          >
            Overview
          </button>
          <button
            id="student-announcements-tab-btn"
            onClick={() => setActiveTab('announcements')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer relative ${
              activeTab === 'announcements'
                ? 'bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 text-white shadow-sm ring-1 ring-blue-400'
                : 'text-indigo-900 bg-indigo-50/90 hover:bg-indigo-100 border border-indigo-200'
            }`}
          >
            <Megaphone className="w-3.5 h-3.5 text-amber-500" />
            <span>Announcements</span>
            {unreadAnnouncementsCount > 0 && (
              <span className="bg-rose-500 text-white text-[10px] font-black px-1.5 py-0.2 rounded-full animate-pulse shadow-xs flex items-center gap-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                {unreadAnnouncementsCount}
              </span>
            )}
          </button>
          {!isSss && !isJamb && (
            <button
              onClick={() => setActiveTab('jss-math')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'jss-math'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-blue-700 bg-blue-50/80 hover:bg-blue-100'
              }`}
            >
              <Calculator className="w-3.5 h-3.5" /> {isJss ? `${canonicalLevel} Subjects` : 'JSS 1–3 Subjects'}
            </button>
          )}
          <button
            onClick={() => setActiveTab('cyber-security')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'cyber-security'
                ? 'bg-gradient-to-r from-indigo-700 via-blue-700 to-cyan-700 text-white shadow-sm ring-1 ring-cyan-400'
                : 'text-indigo-900 bg-indigo-50/90 hover:bg-indigo-100 border border-indigo-200'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-600" /> Cybersecurity Academy
          </button>
          <button
            onClick={() => setActiveTab('study-scheduler')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'study-scheduler'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-emerald-700 bg-emerald-50/80 hover:bg-emerald-100'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" /> Weekly Study Scheduler
          </button>
          <button
            onClick={() => setActiveTab('pomodoro')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'pomodoro'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-amber-800 bg-amber-50/80 hover:bg-amber-100'
            }`}
          >
            <Timer className="w-3.5 h-3.5" /> Pomodoro Timer
          </button>
          <button
            onClick={() => setActiveTab('courses')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'courses'
                ? 'bg-[#2F6FE0] text-white shadow-sm'
                : 'text-[#4C5A75] hover:text-[#0B1D3A]'
            }`}
          >
            Courses ({courses.length})
          </button>
          <button
            onClick={() => setActiveTab('quiz')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'quiz'
                ? 'bg-[#2F6FE0] text-white shadow-sm'
                : 'text-[#4C5A75] hover:text-[#0B1D3A]'
            }`}
          >
            Practice Quiz
          </button>
          <button
            onClick={() => setActiveTab('ai-tutor')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'ai-tutor'
                ? 'bg-[#132C54] text-white shadow-sm'
                : 'text-[#4C5A75] hover:text-[#0B1D3A]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#CC9A2E]" /> AI Tutor
          </button>
        </div>
      </div>

      {/* Iconic Filter Bar */}
      <IconicFilterBar
        selectedSubject={selectedSubjectFilter}
        onSelectSubject={(subj) => {
          setSelectedSubjectFilter(subj);
          if (subj !== 'all') {
            const info = getCourseIconInfo(subj);
            setTutorSubject(info.name);
          }
        }}
        selectedResourceType={selectedResourceType}
        onSelectResourceType={setSelectedResourceType}
        viewMode={viewMode}
        onSelectViewMode={setViewMode}
        searchPlaceholder="Search enrolled courses, modules, or assignments..."
        showResourceTypeTabs={true}
        showViewModeToggles={true}
      />

      {/* Overview Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white border border-[#D8DFEA] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-[#5B6A88]">Cumulative GPA</span>
            <Award className="w-4 h-4 text-[#2E9B58]" />
          </div>
          <p className="font-sora font-extrabold text-2xl text-[#0B1D3A]">{student.gpa.toFixed(2)}</p>
          <p className="text-[10px] text-[#2E9B58] font-semibold mt-1">Top 5% Academic Standing</p>
        </div>

        <div className="bg-white border border-[#D8DFEA] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-[#5B6A88]">Attendance Rate</span>
            <Clock className="w-4 h-4 text-[#2F6FE0]" />
          </div>
          <p className="font-sora font-extrabold text-2xl text-[#0B1D3A]">{student.attendance}</p>
          <p className="text-[10px] text-[#2F6FE0] font-semibold mt-1">112 / 114 Classes Present</p>
        </div>

        <div className="bg-white border border-[#D8DFEA] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-[#5B6A88]">Study Streak</span>
            <Sparkles className="w-4 h-4 text-[#CC9A2E]" />
          </div>
          <p className="font-sora font-extrabold text-2xl text-[#0B1D3A]">{student.streakDays} Days</p>
          <p className="text-[10px] text-[#CC9A2E] font-semibold mt-1">Daily Log Active</p>
        </div>

        <div className="bg-white border border-[#D8DFEA] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-[#5B6A88]">Active Subjects</span>
            <BookOpen className="w-4 h-4 text-[#132C54]" />
          </div>
          <p className="font-sora font-extrabold text-2xl text-[#0B1D3A]">
            {student.subjects?.length || profileCourses.length}
          </p>
          <p className="text-[10px] text-[#132C54] font-semibold mt-1">
            {student.gradeLevel} Curriculum Profile
          </p>
        </div>
      </div>

      {showPhotoModal && (
        <div className="bg-white border border-blue-200 rounded-3xl p-4 shadow-md space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-sora font-bold text-sm text-[#0B1D3A]">
              Manage Profile Photo &amp; Device Permissions
            </h3>
            <button
              type="button"
              onClick={() => setShowPhotoModal(false)}
              className="text-xs font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              Close
            </button>
          </div>
          <ProfilePhotoAndPermissions
            name={student.name}
            avatarUrl={student.avatar}
            onAvatarChange={(url) => onUpdateAvatar?.(url)}
            compact
          />
        </div>
      )}

      {/* TAB CONTENT: DASHBOARD */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          {/* Class / Department / JAMB Track Arrangement Banner */}
          <div className={`rounded-3xl p-5 sm:p-6 border shadow-sm space-y-4 ${
            isJamb
              ? 'bg-gradient-to-r from-emerald-900 via-teal-900 to-[#0B1D3A] text-white border-emerald-500/40'
              : isSss
                ? 'bg-gradient-to-r from-indigo-900 via-blue-900 to-[#0B1D3A] text-white border-indigo-400/40'
                : 'bg-white border-[#D8DFEA] text-[#0B1D3A]'
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                  isJamb
                    ? 'bg-amber-400 text-slate-950'
                    : isSss
                      ? 'bg-cyan-400/20 text-cyan-200 border border-cyan-300/30'
                      : 'bg-blue-100 text-blue-800'
                }`}>
                  {isJamb
                    ? `JAMB UTME Owner Dashboard · ${studentDept}`
                    : isSss
                      ? `${canonicalLevel} · ${studentDept} Department`
                      : `${canonicalLevel !== 'Other' ? canonicalLevel : 'Junior Secondary'} · All JSS Subjects`}
                </span>
                <h3 className="font-sora font-bold text-lg mt-1.5">
                  {isJamb
                    ? 'Your 4 Registered JAMB Subjects & Test Driller'
                    : isSss
                      ? `Senior Secondary ${studentDept} Subject Track`
                      : `Your ${canonicalLevel !== 'Other' ? canonicalLevel : 'Junior Secondary'} Subject Curriculum`}
                </h3>
                <p className={`text-xs mt-0.5 ${isJamb || isSss ? 'text-slate-200' : 'text-slate-500'}`}>
                  {isJamb
                    ? 'Exclusive JAMB Test Driller access unlocked. Live interactive classes match your registered department & subjects.'
                    : isSss
                      ? `Dashboard arranged strictly for your registered ${studentDept} department.`
                      : 'Full access exclusively to Junior Secondary subjects matching your class level. Live class invites appear when available.'}
                </p>
              </div>
              {isJamb && onNavigateRole && (
                <button
                  type="button"
                  onClick={() => onNavigateRole('jamb_driller')}
                  className="shrink-0 bg-amber-400 hover:bg-amber-300 text-slate-950 font-sora font-extrabold text-xs px-5 py-3 rounded-2xl shadow-md cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Award className="w-4 h-4" />
                  Open Test Driller
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {trackSubjects.map((subj) => (
                <span
                  key={subj}
                  className={`text-[11px] font-semibold px-3 py-1.5 rounded-xl border ${
                    isJamb || isSss
                      ? 'bg-white/10 border-white/20 text-white'
                      : 'bg-blue-50 border-blue-200 text-blue-900'
                  }`}
                >
                  {subj}
                </span>
              ))}
            </div>
          </div>

          <PWAInstallButton userSignedIn={true} variant="card" />

          {/* Live 1-on-1 Classroom Invitation Spotlight */}
          {visibleLiveInvites.length > 0 && (
            <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-[#0B1D3A] rounded-3xl p-5 text-white shadow-lg border border-cyan-400/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-rose-500/25 border border-rose-400/50 text-rose-200 flex items-center justify-center shrink-0">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-black">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                      {visibleLiveInvites[0].status === 'live' ? 'LIVE CLASS NOW' : 'CLASS INVITE'}
                    </span>
                    <span className="text-[11px] font-mono text-cyan-200">
                      {visibleLiveInvites[0].subject} • {visibleLiveInvites[0].gradeLevel}
                    </span>
                  </div>
                  <h4 className="font-sora font-bold text-base text-white mt-0.5">
                    {visibleLiveInvites[0].title}
                  </h4>
                  <p className="text-xs text-blue-100/85">
                    Host: {visibleLiveInvites[0].teacherName}
                    {visibleLiveInvites.length > 1
                      ? ` • +${visibleLiveInvites.length - 1} more invite(s) on your notice board`
                      : ' • Join interactively with video, mic & shared whiteboard'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveTab('announcements')}
                  className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold cursor-pointer"
                >
                  All Invites ({visibleLiveInvites.length})
                </button>
                <button
                  type="button"
                  onClick={() => onJoinClassroom?.(visibleLiveInvites[0].roomId, 'student')}
                  className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black inline-flex items-center gap-1.5 shadow-md cursor-pointer"
                >
                  <Video className="w-3.5 h-3.5" /> Join Live Classroom
                </button>
              </div>
            </div>
          )}

          {/* Latest Campus Announcements Spotlight Banner */}
          {announcements.length > 0 && (
            <div className="bg-gradient-to-r from-[#132C54] via-[#1E3A8A] to-[#0B1D3A] rounded-3xl p-5 text-white shadow-md border border-blue-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 to-amber-500 text-slate-950 flex items-center justify-center font-bold shrink-0 mt-0.5 shadow-md">
                  <Megaphone className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300">
                      Live Campus Broadcast
                    </span>
                    {unreadAnnouncementsCount > 0 && (
                      <span className="bg-rose-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full animate-pulse flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                        {unreadAnnouncementsCount} UNREAD
                      </span>
                    )}
                  </div>
                  <h4 className="font-sora font-bold text-sm text-white mt-0.5">
                    {announcements[0].title}
                  </h4>
                  <p className="text-xs text-slate-300 line-clamp-1 mt-0.5">
                    {announcements[0].author} • {announcements[0].message}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab('announcements')}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition-all shadow-sm shrink-0 flex items-center gap-1.5 cursor-pointer"
              >
                <span>Open Notice Board ({announcements.length})</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Academic Level Areas of Learning Banner */}
          <div className="bg-white border border-[#D8DFEA] dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800/80 pb-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="bg-blue-100 dark:bg-blue-900/60 text-blue-800 dark:text-blue-300 text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full border border-blue-200 dark:border-blue-700">
                    {studentCurriculum.levelTitle}
                  </span>
                  <span className="text-xs font-mono text-slate-500">
                    Grade: <strong className="text-slate-800 dark:text-slate-200">{student.gradeLevel}</strong>
                  </span>
                </div>
                <h3 className="font-sora font-bold text-lg sm:text-xl text-[#0B1D3A] dark:text-white mt-1 flex items-center gap-2">
                  <Compass className="w-5 h-5 text-blue-600" />
                  Areas of Learning & Profile Syllabus
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 max-w-2xl">
                  Curriculum pathways strictly adapted to your academic tier. Dashboard displays verified information following {student.name}&apos;s profile records.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="text-right hidden sm:block">
                  <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">Target Examination(s)</span>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    {studentCurriculum.targetExams.map((exam, idx) => (
                      <span key={idx} className="bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-800">
                        {exam}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Grid of Learning Areas for this Academic Level */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {studentCurriculum.areas.map((area) => {
                // Cross-check with student's profile records
                const profileMatch = student.subjects?.find(s => 
                  s.name.toLowerCase().includes(area.title.toLowerCase()) || 
                  area.title.toLowerCase().includes(s.name.toLowerCase()) ||
                  area.category.toLowerCase().includes(s.name.toLowerCase())
                );

                return (
                  <div 
                    key={area.id}
                    className="p-4 rounded-2xl bg-slate-50/80 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 hover:border-blue-500/40 transition-all space-y-3 group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xl p-2 rounded-xl bg-white dark:bg-slate-800 shadow-xs border border-slate-200/80 dark:border-slate-700">
                          {area.icon}
                        </span>
                        <div>
                          <span className="text-[10px] font-mono font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider block">
                            {area.subjectCode}
                          </span>
                          <h4 className="font-sora font-bold text-sm text-slate-900 dark:text-white leading-tight">
                            {area.title}
                          </h4>
                        </div>
                      </div>

                      {profileMatch ? (
                        <span className="bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border border-emerald-300 dark:border-emerald-700 shrink-0">
                          {profileMatch.score}% ({profileMatch.letter})
                        </span>
                      ) : (
                        <span className="bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-[10px] font-mono px-2 py-0.5 rounded-full shrink-0">
                          Core Area
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                      {area.category} — Key modules: {area.keyModules.join(', ')}
                    </p>

                    {/* Competencies */}
                    <div className="space-y-1.5 pt-1 border-t border-slate-200/60 dark:border-slate-700/60">
                      <span className="text-[10px] font-mono uppercase font-bold text-slate-500 dark:text-slate-400 block">
                        Core Competencies
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {area.competencies.slice(0, 3).map((comp, idx) => (
                          <span 
                            key={idx}
                            className="text-[10px] bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-700"
                          >
                            • {comp}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Syllabus Document Opener */}
                    <div className="pt-2 flex items-center justify-between text-xs">
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                        {area.keyModules.length} Modules Registered
                      </span>
                      <button
                        onClick={() => {
                          const matchingDoc = EDUCATIONAL_DOCUMENTS.find(d => 
                            (area.recommendedDocId && d.id === area.recommendedDocId) ||
                            d.subjectId.toLowerCase() === area.id.toLowerCase() ||
                            d.title.toLowerCase().includes(area.title.toLowerCase())
                          );
                          if (matchingDoc) {
                            handleOpenRecentDocument({
                              id: matchingDoc.id,
                              title: matchingDoc.title,
                              subtitle: matchingDoc.subtitle,
                              subjectId: matchingDoc.subjectId,
                              subjectName: matchingDoc.subjectName,
                              category: matchingDoc.category,
                              fileType: matchingDoc.fileType,
                              openedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                              timestamp: Date.now(),
                              readingTimeMinutes: matchingDoc.readingTimeMinutes,
                            });
                          } else {
                            setPlainTextDoc({
                              title: `${area.title} Syllabus & Curriculum`,
                              subtitle: `${studentCurriculum.levelTitle} • ${area.subjectCode}`,
                              content: `CURRICULUM SPECIFICATION: ${area.title}\nAcademic Level: ${studentCurriculum.levelTitle} (${student.gradeLevel})\nTarget Exams: ${studentCurriculum.targetExams.join(', ')}\n\nCATEGORY:\n${area.category}\n\nCORE COMPETENCIES:\n${area.competencies.map(c => `• ${c}`).join('\n')}\n\nSCHEDULED MODULES:\n${area.keyModules.map((m, i) => `${i + 1}. ${m}`).join('\n')}\n\nThis curriculum record pertains specifically to verified student profile: ${student.name} (${student.studentId || student.id}).`,
                              subjectId: area.id,
                              docType: 'Curriculum Specification',
                            });
                          }
                        }}
                        className="text-blue-600 dark:text-blue-400 font-bold hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>Open Syllabus</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Courses Progress & Recent Activity (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white border border-[#D8DFEA] rounded-3xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-sora font-bold text-lg text-[#0B1D3A] flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-[#2F6FE0]" /> Current Course Mastery
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Displaying courses pertaining to {student.name}&apos;s profile records.
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('courses')}
                    className="text-xs font-semibold text-[#2F6FE0] hover:underline cursor-pointer"
                  >
                    View All Details
                  </button>
                </div>

                <div className="space-y-4">
                  {(filteredCourses.length > 0 ? filteredCourses : profileCourses).map((course) => (
                    <div key={course.id} className="p-4 rounded-2xl bg-[#F6F8FB] border border-[#D8DFEA] hover:border-[#2F6FE0]/40 transition-all">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-wider font-semibold text-[#2F6FE0]">
                            {course.code}
                          </span>
                          <h4 className="font-sora font-semibold text-sm text-[#0B1D3A]">{course.title}</h4>
                          <p className="text-xs text-[#5B6A88]">{course.instructor} • {course.schedule}</p>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-xs font-sora font-bold px-3 py-1 rounded-full bg-white border border-[#D8DFEA] text-[#0B1D3A]">
                            Grade: <span className="text-[#2E9B58]">{course.grade}</span>
                          </span>
                          <span className="text-xs font-mono font-bold text-[#0B1D3A]">{course.progress}%</span>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="w-full h-2 bg-[#ECF0F6] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{ width: `${course.progress}%`, backgroundColor: course.color }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* RECENT ACTIVITY WIDGET: Last 5 documents opened by the user with hover scale/shadow transitions */}
              <RecentActivityWidget
                userId={student.id || student.studentId || 'st-101'}
                studentGradeLevel={student.gradeLevel}
                onOpenDocument={handleOpenRecentDocument}
              />
            </div>

            {/* Pending Tasks, Profile Records & AI Launcher (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-[#D8DFEA] rounded-3xl p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-sora font-bold text-base text-[#0B1D3A] flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#CC9A2E]" /> Upcoming Assignments
                  </h3>
                  <span className="text-[11px] font-mono text-slate-500">
                    {filteredAssignments.length} Pending
                  </span>
                </div>

                <div className="space-y-3">
                  {(filteredAssignments.length > 0 ? filteredAssignments : profileAssignments).map((assignment) => (
                    <div key={assignment.id} className="p-3.5 rounded-2xl bg-[#F6F8FB] border border-[#D8DFEA] space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-mono text-[#2F6FE0] font-semibold">{assignment.courseTitle}</span>
                          <h5 className="font-medium text-xs text-[#0B1D3A] leading-snug">{assignment.title}</h5>
                        </div>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                          assignment.status === 'submitted'
                            ? 'bg-[#2E9B58]/10 text-[#2E9B58]'
                            : 'bg-[#CC9A2E]/10 text-[#CC9A2E]'
                        }`}>
                          {assignment.status === 'submitted' ? 'Submitted' : 'Pending'}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-[#5B6A88] pt-1">
                        <span>Due: {assignment.dueDate}</span>
                        {assignment.status === 'pending' && (
                          <button
                            onClick={() => markAssignmentDone(assignment.id)}
                            className="text-[#2E9B58] hover:underline font-semibold text-[11px] cursor-pointer"
                          >
                            Mark Complete
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Student Profile Records Card: Verified Enrolled Subjects */}
              {student.subjects && student.subjects.length > 0 && (
                <div className="bg-white border border-[#D8DFEA] rounded-3xl p-6 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-sora font-bold text-sm text-[#0B1D3A] flex items-center gap-2">
                      <Award className="w-4 h-4 text-emerald-600" /> Profile Subject Records
                    </h4>
                    <span className="text-[10px] font-mono bg-emerald-50 text-emerald-800 font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                      Verified
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Official scores and evaluations registered to {student.name}&apos;s profile:
                  </p>
                  <div className="space-y-2 pt-1">
                    {student.subjects.map((sub, idx) => (
                      <div key={idx} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-xs">
                        <div>
                          <p className="font-sora font-semibold text-slate-800">{sub.name}</p>
                          <p className="text-[10px] text-slate-500">{sub.teacher || 'Assigned Instructor'}</p>
                        </div>
                        <div className="text-right">
                          <span className="font-mono font-bold text-slate-900">{sub.score}%</span>
                          <span className="ml-1 text-[10px] font-mono font-bold text-emerald-600">({sub.letter})</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick AI Tutor Widget */}
              <div className="bg-gradient-to-br from-[#132C54] to-[#0B1D3A] rounded-3xl p-6 text-white space-y-4 shadow-lg">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#CC9A2E]" />
                  <h4 className="font-sora font-bold text-sm">Need Homework Help?</h4>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Ask our Gemini-powered AI Tutor to explain complex topics or generate practice problems for {studentCurriculum.levelTitle}.
                </p>
                <button
                  onClick={() => setActiveTab('ai-tutor')}
                  className="w-full bg-[#2F6FE0] hover:bg-blue-600 text-white font-sora text-xs font-semibold py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  Launch AI Study Tutor <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: ANNOUNCEMENTS & NOTICE BOARD */}
      {activeTab === 'announcements' && (
        <StudentAnnouncementsBoard
          announcements={announcements}
          currentUserId={student.id || student.studentId || 'st-101'}
          onMarkRead={onMarkAnnouncementRead}
          onMarkAllRead={onMarkAllAnnouncementsRead}
          onDeleteAnnouncement={onDeleteAnnouncement}
          onAddAnnouncement={onAddAnnouncement}
          onNavigateRole={onNavigateRole}
          activeRole="student"
          userName={student.name}
          liveClassrooms={liveClassrooms}
          onJoinClassroom={(roomId) => onJoinClassroom?.(roomId, 'student')}
          studentProfile={{
            id: student.id,
            studentId: student.studentId,
            name: student.name,
            gradeLevel: student.gradeLevel,
          }}
        />
      )}

      {/* TAB CONTENT: JSS 1-3 ALL SUBJECTS */}
      {activeTab === 'jss-math' && (
        <JSSAllSubjectsExplorer
          defaultLevel={
            student.gradeLevel?.toUpperCase().includes('JSS1') || student.gradeLevel?.toUpperCase().includes('JSS 1')
              ? 'JSS1'
              : student.gradeLevel?.toUpperCase().includes('JSS2') || student.gradeLevel?.toUpperCase().includes('JSS 2')
              ? 'JSS2'
              : 'JSS3'
          }
        />
      )}

      {/* TAB CONTENT: CYBERSECURITY ACADEMY & ASSESSMENTS */}
      {activeTab === 'cyber-security' && (
        <CyberSecurityExplorer
          onBack={() => setActiveTab('dashboard')}
          currentUser={{
            name: student.name,
            role: 'student',
            studentId: student.id,
            classGrade: student.classGrade,
          }}
        />
      )}

      {/* TAB CONTENT: WEEKLY STUDY SCHEDULER */}
      {activeTab === 'study-scheduler' && (
        <WeeklyStudyScheduler student={student} />
      )}

      {/* TAB CONTENT: POMODORO TIMER */}
      {activeTab === 'pomodoro' && (
        <PomodoroTimer />
      )}

      {/* TAB CONTENT: COURSES */}
      {activeTab === 'courses' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-[#D8DFEA] rounded-2xl p-4 shadow-xs">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              <h3 className="font-sora font-bold text-base text-[#0B1D3A]">
                Enrolled Academic Courses ({filteredCourses.length})
              </h3>
              {selectedSubjectFilter !== 'all' && (
                <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-bold border border-blue-200 font-mono">
                  Filter: {getCourseIconInfo(selectedSubjectFilter).name}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 font-medium">Export / View All:</span>
              <button
                onClick={() => {
                  const combinedText = filteredCourses.map((c) => convertToPlainTextDocument(c, 'course').content).join('\n\n' + '='.repeat(60) + '\n\n');
                  setPlainTextDoc({
                    title: 'iLearnit-365 All Enrolled Courses Syllabus (.txt)',
                    subtitle: `Export of ${filteredCourses.length} Registered Courses`,
                    content: combinedText,
                    subjectId: selectedSubjectFilter,
                    docType: 'COURSE SYLLABUS DOCUMENT',
                  });
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-all cursor-pointer border border-slate-300"
              >
                <FileText className="w-3.5 h-3.5 text-blue-600" />
                <span>All Courses as .txt</span>
              </button>
            </div>
          </div>

          {viewMode === 'plaintext' ? (
            /* Plain Text Direct Inline View */
            <div className="space-y-4">
              {filteredCourses.map((course) => {
                const doc = convertToPlainTextDocument(course, 'course');
                return (
                  <div key={course.id} className="bg-slate-950 text-slate-100 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <div>
                        <span className="text-xs font-mono text-cyan-400 font-bold uppercase">{course.code}</span>
                        <h4 className="font-sora font-bold text-base text-white">{course.title}</h4>
                      </div>
                      <button
                        onClick={() => setPlainTextDoc(doc)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold cursor-pointer shadow-sm"
                      >
                        <Eye className="w-3.5 h-3.5" /> Open Full Screen
                      </button>
                    </div>
                    <pre className="font-mono text-xs text-slate-300 leading-relaxed bg-slate-900/90 p-4 rounded-2xl border border-slate-800/80 overflow-x-auto whitespace-pre-wrap">
                      {doc.content}
                    </pre>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Grid / Card View with Vibrant Iconic Styling */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCourses.map((course) => {
                const iconInfo = getCourseIconInfo(course.title + ' ' + course.code);
                const IconComponent = iconInfo.icon;
                return (
                  <div 
                    key={course.id} 
                    className="bg-white border border-[#D8DFEA] hover:border-blue-400/80 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all space-y-5 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      {/* Course Header with Custom Iconic Badge */}
                      <div className="flex items-start justify-between border-b border-[#ECF0F6] pb-4 gap-3">
                        <div className="flex items-start gap-3">
                          <div className={`w-12 h-12 rounded-2xl ${iconInfo.badgeBg} ${iconInfo.colorClass} border flex items-center justify-center shrink-0 shadow-xs`}>
                            <IconComponent className="w-6 h-6" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-mono font-bold text-[#2F6FE0]">{course.code}</span>
                              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                                {iconInfo.name}
                              </span>
                            </div>
                            <h3 className="font-sora font-bold text-lg text-[#0B1D3A] mt-1 leading-snug">{course.title}</h3>
                            <p className="text-xs text-[#5B6A88]">Instructor: {course.instructor}</p>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-2xl font-sora font-extrabold text-[#2E9B58]">{course.grade}</span>
                          <p className="text-[10px] text-[#5B6A88]">Current Grade</p>
                        </div>
                      </div>

                      {/* Course Stats */}
                      <div className="grid grid-cols-2 gap-3 text-xs text-[#5B6A88]">
                        <div className="bg-[#F6F8FB] p-3 rounded-xl border border-[#D8DFEA]">
                          <span className="block text-[10px] uppercase font-mono text-[#7A8AA8]">Modules</span>
                          <span className="font-bold text-[#0B1D3A]">{course.completedModules} / {course.totalModules} Completed</span>
                        </div>
                        <div className="bg-[#F6F8FB] p-3 rounded-xl border border-[#D8DFEA]">
                          <span className="block text-[10px] uppercase font-mono text-[#7A8AA8]">Schedule</span>
                          <span className="font-bold text-[#0B1D3A]">{course.schedule}</span>
                        </div>
                      </div>

                      {/* Upcoming Task */}
                      <div className="bg-[#ECF0F6]/60 p-3 rounded-xl border border-[#D8DFEA] flex items-center justify-between text-xs">
                        <div>
                          <p className="text-[10px] font-mono text-[#7A8AA8]">UPCOMING TASK</p>
                          <p className="font-medium text-[#0B1D3A]">{course.nextAssignment}</p>
                        </div>
                        <span className="text-[11px] font-semibold text-[#CC9A2E]">{course.nextDueDate}</span>
                      </div>
                    </div>

                    {/* Action Buttons: Plain text & AI Tutor */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#ECF0F6]">
                      <button
                        onClick={() => handleOpenPlainTextDoc(course, 'course')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F6F8FB] hover:bg-slate-200 text-slate-700 text-xs font-semibold transition cursor-pointer border border-[#D8DFEA]"
                        title="View Course Modules converted as Plain Text Document"
                      >
                        <FileText className="w-3.5 h-3.5 text-slate-600" />
                        <span>View .txt Doc</span>
                      </button>

                      <button
                        onClick={() => {
                          setTutorSubject(course.title);
                          setActiveTab('ai-tutor');
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#132C54] hover:bg-[#0B1D3A] text-white text-xs font-semibold transition cursor-pointer shadow-xs"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#CC9A2E]" />
                        <span>Ask AI Tutor</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT: PRACTICE QUIZ */}
      {activeTab === 'quiz' && (
        <div className="max-w-3xl mx-auto bg-white border border-[#D8DFEA] rounded-3xl p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-[#ECF0F6] pb-4">
            <div>
              <span className="text-xs font-mono text-[#2F6FE0] uppercase font-bold">Interactive Learning Assessment</span>
              <h3 className="font-sora font-bold text-xl text-[#0B1D3A]">Subject Knowledge Check</h3>
            </div>
            <div className="bg-[#F6F8FB] border border-[#D8DFEA] px-3 py-1 rounded-full text-xs font-mono text-[#0B1D3A]">
              Question {quizIndex + 1} of {quizQuestions.length}
            </div>
          </div>

          <div className="space-y-4">
            <p className="font-sora font-semibold text-base text-[#0B1D3A] leading-relaxed">
              {quizQuestions[quizIndex].question}
            </p>

            <div className="space-y-2.5">
              {quizQuestions[quizIndex].options.map((opt, idx) => {
                let btnStyle = 'bg-[#F6F8FB] border-[#D8DFEA] text-[#0B1D3A] hover:bg-[#ECF0F6]';
                if (selectedOption === idx) {
                  btnStyle = 'bg-[#2F6FE0]/10 border-[#2F6FE0] text-[#2F6FE0] font-semibold';
                }
                if (quizSubmitted) {
                  if (idx === quizQuestions[quizIndex].correctAnswer) {
                    btnStyle = 'bg-[#2E9B58]/15 border-[#2E9B58] text-[#2E9B58] font-bold';
                  } else if (selectedOption === idx) {
                    btnStyle = 'bg-red-50 border-red-300 text-red-600';
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleQuizAnswer(idx)}
                    className={`w-full text-left p-4 rounded-2xl border text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-between ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {quizSubmitted && idx === quizQuestions[quizIndex].correctAnswer && (
                      <CheckCircle2 className="w-4 h-4 text-[#2E9B58]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Explanation Box with Gemini AI Diagnostic */}
          {quizSubmitted && (
            <div className="space-y-3">
              {/* Dynamic AI Error Analysis / Reinforcement Card */}
              <div
                className={`rounded-2xl p-5 border text-xs sm:text-sm space-y-3 transition-all ${
                  selectedOption === quizQuestions[quizIndex].correctAnswer
                    ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50/90 border-amber-300 text-amber-950 shadow-sm'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-bold uppercase tracking-wider text-xs">
                    <Sparkles
                      className={`w-4 h-4 ${
                        selectedOption === quizQuestions[quizIndex].correctAnswer
                          ? 'text-emerald-600'
                          : 'text-amber-600'
                      }`}
                    />
                    <span>
                      {selectedOption === quizQuestions[quizIndex].correctAnswer
                        ? 'Gemini AI Concept Reinforcement'
                        : 'Gemini AI Instant Error Diagnostic'}
                    </span>
                  </div>
                  {loadingAiExplanation && (
                    <span className="flex items-center gap-1.5 text-xs text-amber-700 font-mono">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Analyzing with Gemini...
                    </span>
                  )}
                </div>

                {loadingAiExplanation ? (
                  <div className="py-2 text-xs text-slate-600 flex items-center gap-2 bg-white/80 p-3 rounded-xl border border-amber-200/50">
                    <RefreshCw className="w-4 h-4 text-amber-600 animate-spin shrink-0" />
                    <span>Gemini AI is examining your choice, identifying any misconceptions, and generating step-by-step guidance...</span>
                  </div>
                ) : aiQuizExplanation ? (
                  <div className="space-y-2">
                    <div className="leading-relaxed text-xs sm:text-sm font-medium text-slate-800 bg-white/90 p-4 rounded-xl border border-amber-200/80 whitespace-pre-wrap shadow-2xs">
                      {aiQuizExplanation}
                    </div>
                    <AITransparencyPanel
                      contextKey={`quiz-diag-${quizQuestions[quizIndex].id}`}
                      sourceFeature="Quiz Diagnostic"
                      subject={student.gradeLevel || 'General'}
                      promptSummary={quizQuestions[quizIndex].question}
                      aiResponse={aiQuizExplanation}
                      methodology="Evaluated student selection against curriculum rubric and step-by-step worked solution."
                      groundingSources={['iLearnit-365 Question Bank', 'Curriculum Reference Explanation']}
                      createdByUser={student.name}
                      compact
                    />
                  </div>
                ) : null}

                <div className="flex items-center justify-between pt-1 border-t border-amber-200/60 text-[11px]">
                  <span className="text-slate-500 font-mono font-medium">
                    {selectedOption === quizQuestions[quizIndex].correctAnswer
                      ? '✅ Correct Choice'
                      : '❌ Misconception Analysis'}
                  </span>
                  <button
                    onClick={() => fetchAiExplanationForQuiz(quizIndex, selectedOption!)}
                    disabled={loadingAiExplanation || selectedOption === null}
                    className="inline-flex items-center gap-1 font-bold text-amber-900 hover:text-amber-950 bg-white border border-amber-300 px-2.5 py-1 rounded-lg transition cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" /> Re-evaluate with Gemini
                  </button>
                </div>
              </div>

              {/* Standard Reference Explanation */}
              <div className="bg-[#2F6FE0]/5 border border-[#2F6FE0]/20 rounded-2xl p-4 text-xs text-[#0B1D3A] space-y-1">
                <p className="font-bold text-[#2F6FE0] flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4" /> Curriculum Reference Explanation:
                </p>
                <p className="leading-relaxed text-[#4C5A75]">{quizQuestions[quizIndex].explanation}</p>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-[#ECF0F6]">
            <span className="text-xs text-[#5B6A88]">Score: {quizScore} / {quizQuestions.length}</span>
            {!quizSubmitted ? (
              <button
                onClick={submitQuizQuestion}
                disabled={selectedOption === null}
                className="bg-[#2E9B58] hover:bg-green-700 disabled:opacity-40 text-white font-sora text-xs font-semibold px-6 py-2.5 rounded-xl transition-all cursor-pointer shadow-sm"
              >
                Submit Answer
              </button>
            ) : quizIndex < quizQuestions.length - 1 ? (
              <button
                onClick={nextQuizQuestion}
                className="bg-[#2F6FE0] hover:bg-blue-600 text-white font-sora text-xs font-semibold px-6 py-2.5 rounded-xl transition-all cursor-pointer shadow-sm"
              >
                Next Question
              </button>
            ) : (
              <div className="text-xs font-bold text-[#2E9B58] bg-[#2E9B58]/10 px-4 py-2 rounded-xl">
                Quiz Complete! Total Score: {quizScore}/{quizQuestions.length}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB CONTENT: AI TUTOR */}
      {activeTab === 'ai-tutor' && (
        <div className="max-w-4xl mx-auto bg-white border border-[#D8DFEA] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#ECF0F6] pb-4 gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#CC9A2E]" />
                <h3 className="font-sora font-bold text-xl text-[#0B1D3A]">Gemini AI Study Companion</h3>
              </div>
              <p className="text-xs text-[#5B6A88]">Interactive 1-on-1 step-by-step tutoring, problem solving & study tips.</p>
            </div>

            {/* Controls: Subject Dropdown & Clear Messages */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 bg-[#F6F8FB] border border-[#D8DFEA] px-3 py-1.5 rounded-xl text-xs font-semibold text-[#0B1D3A]">
                <span>Active Context:</span>
                <select
                  value={tutorSubject}
                  onChange={(e) => setTutorSubject(e.target.value)}
                  className="bg-transparent font-medium text-[#2F6FE0] focus:outline-none cursor-pointer"
                >
                  {Object.values(COURSE_ICON_REGISTRY).map((c) => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                  <option value="Computer Science">Computer Science</option>
                  <option value="Calculus">AP Calculus BC</option>
                  <option value="Physics">Physics II</option>
                  <option value="Literature">World Literature</option>
                </select>
              </div>

              {tutorMessages.length > 1 && (
                <button
                  onClick={() => setShowClearTutorModal(true)}
                  title="Clear conversation history"
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 transition-all cursor-pointer"
                  aria-label="Clear chat messages"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Quick Switch Iconic Subject Pills */}
          <div className="bg-[#F6F8FB] border border-[#D8DFEA] rounded-2xl p-3">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                Instant Subject Context Switcher:
              </span>
              <span className="text-[10px] text-slate-400">Click icon to switch AI focus</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {Object.values(COURSE_ICON_REGISTRY).map((subj) => {
                const SubjIcon = subj.icon;
                const isActive = tutorSubject.toLowerCase().includes(subj.name.toLowerCase()) || 
                                 tutorSubject.toLowerCase() === subj.id.toLowerCase();
                return (
                  <button
                    key={subj.id}
                    onClick={() => {
                      setTutorSubject(subj.name);
                      setTutorMessages((prev) => [
                        ...prev,
                        {
                          sender: 'ai',
                          text: `Switched focus to **${subj.name}**. I'm ready with lessons, formulas, practice questions, and plain text notes for ${subj.name}. What would you like to work on?`,
                          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        },
                      ]);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                      isActive
                        ? `${subj.badgeBg} ${subj.colorClass} border-current ring-1 ring-current shadow-xs`
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <SubjIcon className="w-3.5 h-3.5" />
                    <span>{subj.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Messages Stream */}
          <div className="bg-[#F6F8FB] border border-[#D8DFEA] rounded-2xl p-4 sm:p-6 h-[380px] overflow-y-auto space-y-4">
            {tutorMessages.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#2F6FE0] text-white rounded-br-none'
                      : 'bg-white border border-[#D8DFEA] text-[#0B1D3A] shadow-sm rounded-bl-none whitespace-pre-wrap'
                  }`}
                >
                  {msg.text}
                  {msg.sender === 'ai' && i > 0 && (
                    <AITransparencyPanel
                      contextKey={`student-tutor-${tutorSubject.toLowerCase().replace(/\s+/g, '-')}-${i - 1}`}
                      sourceFeature="AI Study Tutor"
                      subject={tutorSubject}
                      promptSummary={tutorMessages[i - 1]?.text || `Study help in ${tutorSubject}`}
                      aiResponse={msg.text}
                      methodology={`Generated step-by-step explanation tailored to ${tutorSubject} (${student.gradeLevel}).`}
                      groundingSources={[`${tutorSubject} Syllabus`, studentCurriculum.levelTitle]}
                      createdByUser={student.name}
                      compact
                    />
                  )}
                </div>
                <span className="text-[10px] text-[#7A8AA8] mt-1 px-1">{msg.time}</span>
              </div>
            ))}

            {loadingTutor && (
              <div className="flex items-center gap-2 text-xs text-[#2F6FE0] bg-white border border-[#D8DFEA] p-3 rounded-2xl w-fit">
                <RefreshCw className="w-4 h-4 animate-spin" /> AI Tutor is writing a response for {tutorSubject}...
              </div>
            )}
          </div>

          {/* Query Input */}
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={tutorQuery}
              onChange={(e) => setTutorQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendTutorMessage()}
              placeholder={`Ask a question about ${tutorSubject}... (e.g. explain concepts, solve sample questions)`}
              className="flex-1 bg-[#F6F8FB] border border-[#D8DFEA] rounded-xl px-4 py-3 text-xs text-[#0B1D3A] focus:outline-none focus:border-[#2F6FE0]"
            />
            <button
              onClick={handleSendTutorMessage}
              disabled={!tutorQuery.trim() || loadingTutor}
              className="bg-[#2F6FE0] hover:bg-blue-600 disabled:opacity-40 text-white px-5 py-3 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all shadow-sm"
            >
              <Send className="w-4 h-4" /> Ask
            </button>
          </div>
        </div>
      )}

      {/* Confirmation Modal for Clearing AI Tutor Messages */}
      <ConfirmationModal
        isOpen={showClearTutorModal}
        onClose={() => setShowClearTutorModal(false)}
        onConfirm={() => {
          setTutorMessages([
            {
              sender: 'ai',
              text: `Hello ${student.name}! I am your iLearnit-365 AI Study Companion. How can I help you prepare for ${tutorSubject} today?`,
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
          ]);
          setShowClearTutorModal(false);
        }}
        actionType="delete"
        title="Clear Tutor Conversation?"
        description="Are you sure you want to reset this study conversation? All current study messages and problem explanations will be cleared."
        confirmLabel="Yes, Clear Chat"
      />

      {/* Reusable Plain Text Document Modal for All Educational Data (.txt) */}
      <PlainTextDocumentModal
        isOpen={plainTextDoc !== null}
        onClose={() => setPlainTextDoc(null)}
        title={plainTextDoc?.title || 'Educational Document (.txt)'}
        subtitle={plainTextDoc?.subtitle}
        content={plainTextDoc?.content || ''}
        subjectId={plainTextDoc?.subjectId}
        docType={plainTextDoc?.docType}
      />
    </div>
  );
};
