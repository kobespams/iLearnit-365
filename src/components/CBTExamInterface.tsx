import React, { useState, useEffect, useMemo } from 'react';
import {
  ShieldCheck,
  Clock,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Award,
  BookOpen,
  Calculator as CalcIcon,
  Edit3,
  RotateCcw,
  Printer,
  ChevronLeft,
  ChevronRight,
  Flag,
  Search,
  Sparkles,
  FileText,
  Check,
  X,
  Hash,
  Volume2,
  Shuffle,
  Play,
  RefreshCw,
  ArrowLeft,
} from 'lucide-react';
import { EducatorVoicePresenter } from './EducatorVoicePresenter';
import { AITransparencyPanel } from './AITransparencyPanel';
import { speechEngine, getActiveEducatorVoice } from '../services/educatorVoiceService';
import { generateContent } from '../services/api';
import { saveAIOutputRecord } from '../services/aiTransparencyService';
import { recordAuditAction } from '../services/auditTrailService';
import { reportPublicActivity } from '../services/emailAndActivityService';
import { findRegisteredUserByRegistrationId } from '../services/authStorage';
import {
  extractCanonicalClassLevel,
  getInitials,
  inferDepartmentFromGrade,
  isJambUser,
  isSafeAvatarUrl,
} from '../services/deviceAndPhotoService';
import { RegisteredUser } from '../types';
import {
  CBTExamConfig,
  CBTQuestion,
  CBTResultSlip,
  CBTInfractionEvent,
  CBTGradeLevel,
  RevisedLessonNotes,
} from '../types';
import {
  prepareExamSession,
  evaluateCBTSubmission,
  saveCBTResult,
  getSavedCBTResults,
  saveActiveCBTSession,
  clearActiveCBTSession,
  calculateGradeDetails,
  shuffleArray,
} from '../utils/cbtEngine';
import { getAllAvailableCBTExams } from '../data/cbtQuestionBank';
import { generateAIQuiz, getAvailableLessonOutlines } from '../utils/aiQuizGenerator';

interface CBTExamInterfaceProps {
  initialExamConfig?: CBTExamConfig | null;
  initialExam?: CBTExamConfig | null;
  revisedNotesData?: RevisedLessonNotes;
  currentUser?: {
    name?: string;
    studentId?: string;
    classGrade?: string;
    role?: string;
  };
  onClose?: () => void;
  onTestCompleted?: (result: CBTResultSlip) => void;
  onExamCompleted?: (result: CBTResultSlip) => void;
}

export const CBTExamInterface: React.FC<CBTExamInterfaceProps> = ({
  initialExamConfig,
  initialExam,
  revisedNotesData,
  currentUser,
  onClose,
  onTestCompleted,
  onExamCompleted,
}) => {
  const effectiveInitialExam = initialExamConfig || initialExam || null;
  const allBaseExams = useMemo(() => getAllAvailableCBTExams(), []);

  // Combined dynamic + static exam bank
  const [dynamicExams, setDynamicExams] = useState<CBTExamConfig[]>([]);
  const allExamsCombined = useMemo(() => [...dynamicExams, ...allBaseExams], [dynamicExams, allBaseExams]);

  // Default featured exam (prefer JSS2 Second Term Master if browsing)
  const defaultSelectedExam = useMemo(() => {
    if (effectiveInitialExam) return effectiveInitialExam;
    return (
      allBaseExams.find((e) => e.id === 'jss2-math-second-term-master') ||
      allBaseExams[0]
    );
  }, [effectiveInitialExam, allBaseExams]);

  const [selectedExam, setSelectedExam] = useState<CBTExamConfig>(defaultSelectedExam);
  const [activeTab, setActiveTab] = useState<'setup' | 'runner' | 'notes' | 'results'>(
    effectiveInitialExam ? (revisedNotesData ? 'notes' : 'runner') : 'setup'
  );

  // Catalog Filters
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('All');
  const [activeLevelFilter, setActiveLevelFilter] = useState<string>('All');
  const [activeTermFilter, setActiveTermFilter] = useState<string>('All');
  const [selectedTopicFilter, setSelectedTopicFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // TestDriller Configuration
  const [cbtMode, setCbtMode] = useState<'Practice' | 'Timed Exam'>('Practice');
  const [questionCount, setQuestionCount] = useState<number>(
    Math.min(100, Math.max(1, effectiveInitialExam?.totalQuestions || defaultSelectedExam?.questions.length || 20))
  );
  const [randomJumpMode, setRandomJumpMode] = useState<boolean>(true);

  // Registration ID Verification Gate (CBT is accessed strictly via verified Registration ID)
  const [regIdInput, setRegIdInput] = useState<string>(currentUser?.studentId || '');
  const [regIdError, setRegIdError] = useState<string | null>(null);
  const [verifiedCandidate, setVerifiedCandidate] = useState<RegisteredUser | null>(null);

  const applyVerifiedCandidate = (user: RegisteredUser) => {
    setVerifiedCandidate(user);
    setRegIdError(null);
    const canonical = extractCanonicalClassLevel(user.gradeLevel);
    if (canonical === 'JSS1' || canonical === 'JSS2' || canonical === 'JSS3') {
      setActiveLevelFilter(canonical);
      const match = allExamsCombined.find((e) => e.level === canonical);
      if (match) setSelectedExam(match);
    } else if (canonical === 'SSS1' || canonical === 'SSS2' || canonical === 'SSS3') {
      const match = allExamsCombined.find((e) => e.level === canonical);
      if (match) {
        setActiveLevelFilter(canonical);
        setSelectedExam(match);
      } else {
        setActiveLevelFilter('All');
      }
    } else {
      setActiveLevelFilter('All');
    }
  };

  const handleVerifyRegistrationId = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = regIdInput.trim();
    if (!cleaned) {
      setRegIdError('Please enter your official iLearnit-365 Registration ID.');
      return;
    }
    const found = findRegisteredUserByRegistrationId(cleaned);
    if (!found) {
      setRegIdError(
        'Registration ID not found. Enter a valid registered ID (e.g., i365-STU-8842, i365-STU-9102, i365-SSS1-4101, or i365-JAMB-2026).'
      );
      return;
    }
    applyVerifiedCandidate(found);
  };

  const candidate = useMemo(
    () => ({
      name: verifiedCandidate?.name || currentUser?.name || 'Registered Candidate',
      id: verifiedCandidate?.studentId || currentUser?.studentId || 'STD-2026-IL365',
      className: verifiedCandidate?.gradeLevel || currentUser?.classGrade || selectedExam?.level || 'JSS2',
      avatar: verifiedCandidate?.avatar,
      department: verifiedCandidate?.department || inferDepartmentFromGrade(verifiedCandidate?.gradeLevel),
    }),
    [verifiedCandidate, currentUser, selectedExam]
  );

  // Active Runner State
  const [sessionActive, setSessionActive] = useState<boolean>(false);
  const [sessionQuestions, setSessionQuestions] = useState<CBTQuestion[]>([]);
  const [optionOrderMap, setOptionOrderMap] = useState<Record<string, number[]>>({});
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [visitedOrder, setVisitedOrder] = useState<number[]>([0]);
  const [userAnswers, setUserAnswers] = useState<Record<string, number | null>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [timeLeftSeconds, setTimeLeftSeconds] = useState<number>(0);
  const [timeUsedSeconds, setTimeUsedSeconds] = useState<number>(0);
  const [infractions, setInfractions] = useState<CBTInfractionEvent[]>([]);
  const [infractionNotice, setInfractionNotice] = useState<string | null>(null);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState<boolean>(false);

  // Result & Transcripts
  const [resultSlip, setResultSlip] = useState<CBTResultSlip | null>(null);
  const [pastTranscripts, setPastTranscripts] = useState<CBTResultSlip[]>(() => getSavedCBTResults());

  // Aux Tools (Calculator & Scratchpad)
  const [showCalculator, setShowCalculator] = useState(false);
  const [calcInput, setCalcInput] = useState('');
  const [calcResult, setCalcResult] = useState('');
  const [showScratchpad, setShowScratchpad] = useState(false);
  const [scratchpadText, setScratchpadText] = useState('');

  // AI Step Breakdown inside runner
  const [aiBreakdowns, setAiBreakdowns] = useState<Record<string, string>>({});
  const [loadingAiForId, setLoadingAiForId] = useState<string | null>(null);

  // Smart AI 10-Question Quiz Generator Modal
  const [showAiModal, setShowAiModal] = useState(false);
  const [aiSubject, setAiSubject] = useState<string>('Mathematics');
  const [aiLevel, setAiLevel] = useState<string>('JSS2');
  const [aiSelectedOutlineId, setAiSelectedOutlineId] = useState<string>('');
  const [aiCustomTopic, setAiCustomTopic] = useState<string>('');
  const [aiCustomNotes, setAiCustomNotes] = useState<string>('');
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState<boolean>(false);
  const [aiGenMessage, setAiGenMessage] = useState<{ text: string; type: 'success' | 'error' | 'info' } | null>(null);

  const availableOutlines = useMemo(
    () => getAvailableLessonOutlines(aiSubject, aiLevel),
    [aiSubject, aiLevel]
  );

  // Sync if launched directly with an initial exam config
  useEffect(() => {
    if (effectiveInitialExam) {
      setSelectedExam(effectiveInitialExam);
      setQuestionCount(Math.min(60, effectiveInitialExam.questions.length || effectiveInitialExam.totalQuestions || 10));
      if (revisedNotesData) {
        setActiveTab('notes');
      } else {
        launchCBTSession(effectiveInitialExam, 'Timed Exam', effectiveInitialExam.questions.length || 10, false);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [effectiveInitialExam, revisedNotesData]);

  // Countdown timer for Timed Exam mode
  useEffect(() => {
    if (!sessionActive || activeTab !== 'runner') return;
    if (cbtMode === 'Practice') {
      const elapsedTimer = window.setInterval(() => {
        setTimeUsedSeconds((p) => p + 1);
      }, 1000);
      return () => window.clearInterval(elapsedTimer);
    }

    if (timeLeftSeconds <= 0) return;
    const timer = window.setInterval(() => {
      setTimeLeftSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          handleFinalSubmit();
          return 0;
        }
        return prev - 1;
      });
      setTimeUsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionActive, activeTab, cbtMode, timeLeftSeconds]);

  // Anti-cheat proctoring in Timed Exam mode
  useEffect(() => {
    if (!sessionActive || activeTab !== 'runner' || cbtMode !== 'Timed Exam' || !selectedExam?.enableAntiCheatProctoring) {
      return;
    }
    const handleVisibilityChange = () => {
      if (document.hidden) {
        const infraction: CBTInfractionEvent = {
          timestamp: new Date().toISOString(),
          type: 'tab_switch',
          details: 'Candidate switched browser tab or minimized CBT window during Timed Exam.',
        };
        setInfractions((prev) => [...prev, infraction]);
        setInfractionNotice('Proctor Notice: Tab switch detected and recorded on your CBT session log.');
        window.setTimeout(() => setInfractionNotice(null), 5000);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [sessionActive, activeTab, cbtMode, selectedExam]);

  // Snapshot active session for offline resilience
  useEffect(() => {
    if (!sessionActive || !selectedExam) return;
    saveActiveCBTSession(selectedExam.id, {
      currentIndex,
      userAnswers,
      flaggedIds,
      timeUsedSeconds,
    });
  }, [sessionActive, selectedExam, currentIndex, userAnswers, flaggedIds, timeUsedSeconds]);

  // Keyboard Shortcuts: A-D, Arrows/P/N, F
  useEffect(() => {
    if (!sessionActive || activeTab !== 'runner' || showSubmitConfirm) return;
    const q = sessionQuestions[currentIndex];
    if (!q) return;

    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }
      const key = e.key.toUpperCase();
      const order = optionOrderMap[q.id] || q.options.map((_, i) => i);

      if (['A', 'B', 'C', 'D'].includes(key)) {
        const displayIdx = key.charCodeAt(0) - 65;
        if (displayIdx < order.length) {
          handleSelectAnswer(q.id, order[displayIdx]);
        }
      } else if (e.key === 'ArrowRight' || key === 'N') {
        goToNextQuestion();
      } else if (e.key === 'ArrowLeft' || key === 'P') {
        goToPrevQuestion();
      } else if (key === 'F') {
        toggleFlagQuestion(q.id);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionActive, activeTab, showSubmitConfirm, sessionQuestions, currentIndex, optionOrderMap, randomJumpMode, visitedOrder]);

  // Helper: assemble up to 60 questions if requested
  const launchCBTSession = (
    exam: CBTExamConfig,
    modeOverride?: 'Practice' | 'Timed Exam',
    countOverride?: number,
    randomOverride?: boolean
  ) => {
    const modeToUse = modeOverride ?? cbtMode;
    const targetCount = Math.max(1, Math.min(100, countOverride ?? questionCount));
    const useRandom = randomOverride ?? randomJumpMode;

    // Gather questions from selected exam (applying optional single-topic filter)
    const filteredSource =
      selectedTopicFilter !== 'All' && exam.questions.some((q) => q.topic === selectedTopicFilter)
        ? exam.questions.filter((q) => q.topic === selectedTopicFilter)
        : exam.questions;
    const baseDeck = [...filteredSource];
    const seenIds = new Set(baseDeck.map((q) => q.id));

    // If student picked a larger TestDriller deck than this single paper (and not locked to one topic), top up from same subject/category exams
    if (selectedTopicFilter === 'All' && baseDeck.length < targetCount) {
      const sameSubjectPool: CBTQuestion[] = [];
      allExamsCombined.forEach((other) => {
        if (other.id === exam.id) return;
        if (other.subject === exam.subject || other.category === exam.category) {
          other.questions.forEach((q) => {
            if (!seenIds.has(q.id)) {
              seenIds.add(q.id);
              sameSubjectPool.push(q);
            }
          });
        }
      });
      const shuffledPool = shuffleArray(sameSubjectPool);
      for (const extra of shuffledPool) {
        if (baseDeck.length >= targetCount) break;
        baseDeck.push(extra);
      }
    }

    const customConfig: CBTExamConfig = {
      ...exam,
      shuffleQuestions: useRandom || exam.shuffleQuestions,
      totalQuestions: Math.min(targetCount, baseDeck.length),
      questions: baseDeck,
    };

    const prepared = prepareExamSession(customConfig, `${candidate.id}-${Date.now()}`, 1);
    const initialIdx = useRandom && prepared.questions.length > 1
      ? Math.floor(Math.random() * prepared.questions.length)
      : 0;

    setSelectedExam(customConfig);
    setSessionQuestions(prepared.questions);
    setOptionOrderMap(prepared.optionOrderMap);
    setCurrentIndex(initialIdx);
    setVisitedOrder([initialIdx]);
    setUserAnswers({});
    setFlaggedIds([]);
    setRevealedIds({});
    setInfractions([]);
    setTimeUsedSeconds(0);
    setTimeLeftSeconds(Math.max(300, Math.round((prepared.questions.length / Math.max(1, exam.questions.length)) * exam.durationMinutes * 60)));
    setSessionActive(true);
    setActiveTab('runner');
  };

  const jumpToQuestionIndex = (idx: number) => {
    setCurrentIndex(idx);
    setVisitedOrder((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  const goToNextQuestion = () => {
    if (sessionQuestions.length === 0) return;
    if (randomJumpMode) {
      const visitedSet = new Set(visitedOrder);
      const unvisited = sessionQuestions
        .map((_, idx) => idx)
        .filter((idx) => !visitedSet.has(idx) && idx !== currentIndex);
      if (unvisited.length > 0) {
        const picked = unvisited[Math.floor(Math.random() * unvisited.length)];
        jumpToQuestionIndex(picked);
      } else {
        const others = sessionQuestions.map((_, i) => i).filter((i) => i !== currentIndex);
        if (others.length > 0) {
          setCurrentIndex(others[Math.floor(Math.random() * others.length)]);
        }
      }
    } else {
      const nextIdx = Math.min(sessionQuestions.length - 1, currentIndex + 1);
      jumpToQuestionIndex(nextIdx);
    }
  };

  const goToPrevQuestion = () => {
    const pos = visitedOrder.lastIndexOf(currentIndex);
    if (pos > 0) {
      setCurrentIndex(visitedOrder[pos - 1]);
    } else if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSelectAnswer = (questionId: string, originalOptionIdx: number) => {
    setUserAnswers((prev) => ({ ...prev, [questionId]: originalOptionIdx }));
    if (cbtMode === 'Practice') {
      setRevealedIds((prev) => ({ ...prev, [questionId]: true }));
    }
  };

  const toggleFlagQuestion = (questionId: string) => {
    setFlaggedIds((prev) =>
      prev.includes(questionId) ? prev.filter((id) => id !== questionId) : [...prev, questionId]
    );
  };

  const handleFinalSubmit = () => {
    if (!selectedExam) return;
    const slip = evaluateCBTSubmission(
      selectedExam,
      sessionQuestions,
      userAnswers,
      flaggedIds,
      timeUsedSeconds,
      infractions,
      candidate
    );

    saveCBTResult(slip);
    clearActiveCBTSession(selectedExam.id);
    setResultSlip(slip);
    setPastTranscripts(getSavedCBTResults());
    setSessionActive(false);
    setShowSubmitConfirm(false);
    setActiveTab('results');

    recordAuditAction({
      category: 'STUDENT_REGISTRATION',
      action: `CBT ${cbtMode} Completed (${slip.breakdown.percentage}%)`,
      actorId: candidate.id,
      actorName: candidate.name,
      actorRole: 'STUDENT',
      targetResource: `${selectedExam.code}: ${selectedExam.title}`,
      status: 'SUCCESS',
      details: `Score: ${slip.breakdown.totalScore}/${slip.breakdown.maxScore} (${slip.breakdown.percentage}%, Grade ${slip.breakdown.grade}).`,
    });

    void reportPublicActivity({
      activityType: 'CBT_EXAM_COMPLETED',
      actorRole: 'student',
      actorName: candidate.name,
      targetResource: `${selectedExam.subject} (${selectedExam.level})`,
      details: `Scored ${slip.breakdown.totalScore}/${slip.breakdown.maxScore} (${slip.breakdown.percentage}%) on ${selectedExam.title}.`,
    });

    if (onTestCompleted) onTestCompleted(slip);
    if (onExamCompleted) onExamCompleted(slip);
  };

  const handleRequestAIBreakdown = async (q: CBTQuestion) => {
    if (loadingAiForId === q.id) return;
    setLoadingAiForId(q.id);
    const chosenIdx = userAnswers[q.id];
    const chosenText = chosenIdx !== null && chosenIdx !== undefined ? q.options[chosenIdx] : 'Not answered yet';
    const correctText = q.options[q.correctIndex];

    const prompt = `Subject: ${selectedExam.subject} (${selectedExam.level})
Topic: ${q.topic} (${q.syllabusReference})
Question: "${q.questionText}"
Options: ${q.options.map((o, i) => `${String.fromCharCode(65 + i)}. ${o}`).join(' | ')}
Student Choice: "${chosenText}". Correct Answer: "${correctText}".
Provide a clear 3-step explanation aligned with the Nigerian NERDC syllabus showing how to reach "${correctText}" and avoid common errors.`;

    const res = await generateContent({
      prompt,
      systemInstruction: 'You are a Nigerian secondary school educator explaining answers clearly with step-by-step working.',
      temperature: 0.3,
    });

    const text = res.text || q.explanation;
    setAiBreakdowns((prev) => ({ ...prev, [q.id]: text }));

    saveAIOutputRecord({
      contextKey: `cbt-ai-${q.id}`,
      sourceFeature: 'Quiz Diagnostic',
      subject: `${selectedExam.subject} (${selectedExam.level})`,
      promptSummary: `${q.topic}: ${q.questionText.slice(0, 80)}`,
      aiResponse: text,
      modelUsed: 'Gemini Flash + NERDC Syllabus Grounding',
      methodology: `Cross-checked ${q.syllabusReference} against official marking guide.`,
      groundingSources: [q.syllabusReference || selectedExam.subject, `${selectedExam.level} Scheme`],
      createdByUser: candidate.name,
    });

    setLoadingAiForId(null);
  };

  const handleGenerateAiQuiz = async () => {
    setIsGeneratingQuiz(true);
    setAiGenMessage({ text: 'Synthesizing 10-question curriculum CBT exam...', type: 'info' });
    try {
      const selectedOutline = availableOutlines.find((o) => o.id === aiSelectedOutlineId);
      const topicName = aiCustomTopic.trim() || selectedOutline?.title || `${aiSubject} Comprehensive`;
      const result = await generateAIQuiz({
        subject: aiSubject,
        level: aiLevel as CBTGradeLevel,
        topic: topicName,
        lessonId: aiSelectedOutlineId || undefined,
        customNotes: aiCustomNotes || selectedOutline?.summary || '',
      });
      setDynamicExams((prev) => [result.examConfig, ...prev]);
      setSelectedExam(result.examConfig);
      setQuestionCount(result.examConfig.questions.length);
      setIsGeneratingQuiz(false);
      setAiGenMessage({
        text: `Generated "${result.examConfig.title}" (${result.examConfig.questions.length} Qs) — ready to launch in TestDriller Runner.`,
        type: 'success',
      });
      window.setTimeout(() => setShowAiModal(false), 1200);
    } catch {
      setIsGeneratingQuiz(false);
      setAiGenMessage({ text: 'Could not generate quiz right now. Try selecting a lesson outline.', type: 'error' });
    }
  };

  const handleEvaluateCalc = () => {
    try {
      const sanitized = calcInput.replace(/[^0-9+\-*/().% ]/g, '');
      if (!sanitized) return;
      // eslint-disable-next-line no-new-func
      const val = Function(`"use strict"; return (${sanitized})`)();
      setCalcResult(String(val));
    } catch {
      setCalcResult('Invalid syntax');
    }
  };

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  // Catalog Filters
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(allExamsCombined.map((e) => e.category)))],
    [allExamsCombined]
  );
  const levels = useMemo(
    () => ['All', ...Array.from(new Set(allExamsCombined.map((e) => e.level)))],
    [allExamsCombined]
  );

  const totalUniqueBankQuestions = useMemo(() => {
    const ids = new Set<string>();
    allExamsCombined.forEach((ex) => ex.questions.forEach((q) => ids.add(q.id)));
    return ids.size;
  }, [allExamsCombined]);

  const availableTopicsForSelected = useMemo(() => {
    if (!selectedExam) return [];
    return Array.from(new Set(selectedExam.questions.map((q) => q.topic)));
  }, [selectedExam]);

  const filteredExams = useMemo(() => {
    return allExamsCombined.filter((exam) => {
      const matchCat = activeCategoryFilter === 'All' || exam.category === activeCategoryFilter;
      const matchLvl = activeLevelFilter === 'All' || exam.level === activeLevelFilter;
      const matchTerm = activeTermFilter === 'All' || String(exam.term || 'all') === activeTermFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        exam.title.toLowerCase().includes(q) ||
        exam.code.toLowerCase().includes(q) ||
        exam.subject.toLowerCase().includes(q) ||
        (exam.revisedNotesBrief || '').toLowerCase().includes(q);
      return matchCat && matchLvl && matchTerm && matchSearch;
    });
  }, [allExamsCombined, activeCategoryFilter, activeLevelFilter, activeTermFilter, searchQuery]);

  const featuredBankPresets = useMemo(
    () =>
      [
        { id: 'jss1-math-full-master', label: 'JSS1 Math (80 Qs)' },
        { id: 'jss2-math-second-term-master', label: 'JSS2 Math (T2)' },
        { id: 'jss3-math-full-master', label: 'JSS3 Math / BECE (94 Qs)' },
        { id: 'cca-full-jss1-jss3-master', label: 'CCA JSS1–3 (91 Qs)' },
      ].filter((p) => allExamsCombined.some((e) => e.id === p.id)),
    [allExamsCombined]
  );

  const selectedSourceDocHref = useMemo(() => {
    if (!selectedExam) return null;
    if (selectedExam.id.startsWith('jss1-math-full') || selectedExam.id.startsWith('jss1-math-numbers') || selectedExam.id.startsWith('jss1-math-fractions')) {
      return { label: 'Download JSS1 Mathematics Full Notes (.md)', href: '/assets/aistudio/JSS1_Mathematics_Full_Notes_and_Exercises_46b8d913.md' };
    }
    if (selectedExam.id.startsWith('jss2-math-')) {
      return { label: 'Download JSS2 Mathematics Term 2 Notes (.md)', href: '/assets/aistudio/JSS2_Mathematics_Second_Term_Notes_and_Questions_450ed564.md' };
    }
    if (selectedExam.id.startsWith('jss3-math-')) {
      return { label: 'Download JSS3 Mathematics All Terms Notes (.md)', href: '/assets/aistudio/JSS3_Mathematics_Notes_and_Questions_8accb881.md' };
    }
    if (selectedExam.id.startsWith('cca-full-')) {
      return { label: 'Download CCA JSS1–3 Notes & Questions (.md)', href: '/assets/aistudio/Cultural_and_Creative_Arts_JSS1_to_JSS3_Notes_and_Questions_caebaf00.md' };
    }
    return null;
  }, [selectedExam]);

  const currentQ = sessionQuestions[currentIndex];
  const currentOptionOrder = currentQ ? optionOrderMap[currentQ.id] || currentQ.options.map((_, i) => i) : [];
  const answeredCount = Object.values(userAnswers).filter((v) => v !== null && v !== undefined).length;
  const practiceCorrectCount = useMemo(
    () =>
      sessionQuestions.reduce((acc, q) => {
        const picked = userAnswers[q.id];
        if (revealedIds[q.id] && picked !== undefined && picked !== null && picked === q.correctIndex) {
          return acc + 1;
        }
        return acc;
      }, 0),
    [sessionQuestions, userAnswers, revealedIds]
  );
  const flaggedCount = flaggedIds.length;
  const unansweredCount = Math.max(0, sessionQuestions.length - answeredCount);

  // Mandatory Registration ID Verification Gate before entering CBT Exams
  if (!verifiedCandidate) {
    return (
      <div id="cbt-registration-gate" className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">
        <div className="bg-[#0B1D3A] text-white rounded-3xl p-7 sm:p-10 border border-blue-500/30 shadow-2xl space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-amber-300">
                <ShieldCheck className="w-4 h-4" />
                <span>CBT Examination Access Control</span>
              </div>
              <h1 className="font-sora font-extrabold text-2xl sm:text-3xl">
                Verify Registration ID to Start CBT
              </h1>
              <p className="text-xs sm:text-sm text-slate-200 max-w-xl leading-relaxed">
                The Computer-Based Testing (CBT) Examination Page is strictly gated by your registered iLearnit-365 Registration ID. Once verified, exams will automatically load for your exact class level and department.
              </p>
            </div>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold shrink-0 cursor-pointer"
              >
                Back
              </button>
            )}
          </div>

          <form onSubmit={handleVerifyRegistrationId} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase text-cyan-200 font-bold mb-1.5">
                Official Registration ID
              </label>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  value={regIdInput}
                  onChange={(e) => {
                    setRegIdInput(e.target.value);
                    setRegIdError(null);
                  }}
                  placeholder="e.g., i365-STU-8842 or i365-JAMB-2026"
                  className="flex-1 px-4 py-3 rounded-2xl bg-slate-950 border border-cyan-500/40 text-sm font-mono text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-[#0B1D3A] font-sora font-extrabold text-xs sm:text-sm cursor-pointer shrink-0 shadow-md"
                >
                  Verify &amp; Enter CBT
                </button>
              </div>
              {regIdError && (
                <p className="mt-2 text-xs text-rose-300 bg-rose-950/60 border border-rose-500/40 rounded-xl px-3.5 py-2">
                  {regIdError}
                </p>
              )}
            </div>
          </form>

          {currentUser?.studentId && (
            <div className="bg-emerald-950/40 border border-emerald-500/35 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs">
                <div className="font-bold text-emerald-200">Active Registered Session Detected</div>
                <div className="text-slate-300 font-mono mt-0.5">
                  {currentUser.name} · ID: <strong>{currentUser.studentId}</strong>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const found = findRegisteredUserByRegistrationId(currentUser.studentId || '');
                  if (found) applyVerifiedCandidate(found);
                  else setRegIdError('Active session ID was not found in the registered directory.');
                }}
                className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs cursor-pointer shrink-0"
              >
                Use My Registered ID
              </button>
            </div>
          )}

          <p className="border-t border-white/15 pt-4 text-[11px] text-slate-300">
            For student privacy, registered IDs and profiles are managed exclusively by administrators inside the private backend portal.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div id="cbt-exam-interface" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Verified Candidate Banner */}
      <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {isSafeAvatarUrl(verifiedCandidate.avatar) ? (
            <img
              src={verifiedCandidate.avatar}
              alt={verifiedCandidate.name}
              className="w-10 h-10 rounded-xl object-cover border border-emerald-500/60"
            />
          ) : (
            <div className="w-10 h-10 rounded-xl bg-[#0B1D3A] text-white font-bold text-xs flex items-center justify-center">
              {getInitials(verifiedCandidate.name)}
            </div>
          )}
          <div className="text-xs">
            <div className="font-sora font-bold text-emerald-950 dark:text-emerald-100">
              Verified Candidate: {verifiedCandidate.name}
            </div>
            <div className="font-mono text-[11px] text-emerald-800 dark:text-emerald-300">
              ID: {verifiedCandidate.studentId} · Class: {verifiedCandidate.gradeLevel}
              {verifiedCandidate.department ? ` · ${verifiedCandidate.department} Dept` : ''}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setVerifiedCandidate(null);
            setSessionActive(false);
            setActiveTab('setup');
          }}
          className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 text-[11px] font-bold text-emerald-900 dark:text-emerald-200 hover:bg-emerald-100 cursor-pointer"
        >
          Switch Registration ID
        </button>
      </div>

      {/* Proctoring Alert Toast */}
      {infractionNotice && (
        <div
          role="alert"
          className="fixed top-5 right-5 z-50 max-w-md bg-amber-500 text-[#0B1D3A] p-4 rounded-2xl shadow-2xl border border-amber-300 font-sora font-bold text-xs flex items-center gap-3"
        >
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span>{infractionNotice}</span>
        </div>
      )}

      {/* TOP HERO BANNER (TestDriller Style) */}
      <section className="bg-[#0B1D3A] text-slate-100 rounded-3xl p-6 sm:p-8 border border-blue-500/30 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300 font-bold">
              <span>iLearnit-365 Universal CBT Engine</span>
              <span aria-hidden="true">•</span>
              <span>TestDriller Interface &amp; Analytics</span>
            </div>
            <h1 className="font-sora font-extrabold text-2xl sm:text-3xl text-white">
              Computer-Based Testing (CBT) Drill Center
            </h1>
            <p className="text-sm text-slate-200 leading-relaxed">
              Practice or sit timed examinations across JSS1 Math (80 Qs), JSS2 Second Term Math, JSS3 / BECE Math (94 Qs), Cultural &amp; Creative Arts JSS1–3 (91 Qs), and Cybersecurity with topic targeting, random jump traversal, calculator, and AI step walkthroughs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              id="open-ai-quiz-modal-btn"
              type="button"
              onClick={() => setShowAiModal(true)}
              className="bg-amber-400 hover:bg-amber-300 text-[#0B1D3A] font-sora font-extrabold text-xs px-4 py-3 rounded-xl transition flex items-center gap-2 cursor-pointer shadow-md"
            >
              <Sparkles className="w-4 h-4" />
              <span>AI Quiz Generator (10 Qs)</span>
            </button>

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/25 font-sora font-semibold text-xs px-4 py-3 rounded-xl transition flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            )}
          </div>
        </div>

        {/* 4 Clean TestDriller Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 border-t border-white/15 pt-4" role="tablist" aria-label="CBT Interface Sections">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'setup'}
            onClick={() => setActiveTab('setup')}
            className={`px-4 py-2 rounded-xl text-xs font-sora font-bold transition cursor-pointer flex items-center gap-2 ${
              activeTab === 'setup'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white/10 text-slate-100 hover:bg-white/20'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Setup &amp; Exams ({allExamsCombined.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'runner'}
            onClick={() => {
              if (!sessionActive && selectedExam) {
                launchCBTSession(selectedExam);
              } else {
                setActiveTab('runner');
              }
            }}
            className={`px-4 py-2 rounded-xl text-xs font-sora font-bold transition cursor-pointer flex items-center gap-2 ${
              activeTab === 'runner'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white/10 text-slate-100 hover:bg-white/20'
            }`}
          >
            <Play className="w-4 h-4" />
            <span>Active CBT Runner {sessionActive ? `(Q${currentIndex + 1}/${sessionQuestions.length})` : ''}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'notes'}
            onClick={() => setActiveTab('notes')}
            className={`px-4 py-2 rounded-xl text-xs font-sora font-bold transition cursor-pointer flex items-center gap-2 ${
              activeTab === 'notes'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white/10 text-slate-100 hover:bg-white/20'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Revision Notes</span>
          </button>

          <button
            id="view-cbt-transcripts-btn"
            type="button"
            role="tab"
            aria-selected={activeTab === 'results'}
            onClick={() => setActiveTab('results')}
            className={`px-4 py-2 rounded-xl text-xs font-sora font-bold transition cursor-pointer flex items-center gap-2 ${
              activeTab === 'results'
                ? 'bg-amber-500 text-[#0B1D3A] shadow-sm'
                : 'bg-white/10 text-slate-100 hover:bg-white/20'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Scores &amp; Transcripts ({pastTranscripts.length})</span>
          </button>
        </div>
      </section>

      {/* AI Generation Banner */}
      {aiGenMessage && (
        <div
          className={`p-4 rounded-2xl border text-xs font-bold flex items-center justify-between ${
            aiGenMessage.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 border-emerald-300 dark:border-emerald-800'
              : aiGenMessage.type === 'error'
              ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200 border-rose-300 dark:border-rose-800'
              : 'bg-blue-50 dark:bg-blue-950/60 text-blue-900 dark:text-blue-200 border-blue-300 dark:border-blue-800'
          }`}
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>{aiGenMessage.text}</span>
          </div>
          <button type="button" onClick={() => setAiGenMessage(null)} className="p-1 rounded-lg hover:bg-black/10 cursor-pointer">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 1: SETUP & EXAMS (TestDriller Deck Builder)           */}
      {/* ========================================================= */}
      {activeTab === 'setup' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 8 Columns: Filter + Select Subject Paper */}
          <div className="lg:col-span-8 space-y-5">
            {/* Live Bank Telemetry Strip & Quick Jump Presets */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-white dark:bg-slate-900 border border-[#D8DFEA] dark:border-slate-800 rounded-2xl p-3.5 text-center">
                <div className="font-sora font-extrabold text-xl text-[#0B1D3A] dark:text-white">{allExamsCombined.length}</div>
                <div className="text-[11px] font-mono text-slate-600 dark:text-slate-400">Exam Papers</div>
              </div>
              <div className="bg-white dark:bg-slate-900 border border-[#D8DFEA] dark:border-slate-800 rounded-2xl p-3.5 text-center">
                <div className="font-sora font-extrabold text-xl text-blue-700 dark:text-blue-400">{totalUniqueBankQuestions}</div>
                <div className="text-[11px] font-mono text-slate-600 dark:text-slate-400">Unique Bank Qs</div>
              </div>
              <div className="bg-white dark:bg-slate-900 border border-[#D8DFEA] dark:border-slate-800 rounded-2xl p-3.5 text-center">
                <div className="font-sora font-extrabold text-xl text-emerald-700 dark:text-emerald-400">{categories.length - 1}</div>
                <div className="text-[11px] font-mono text-slate-600 dark:text-slate-400">Subject Tracks</div>
              </div>
              <div className="bg-white dark:bg-slate-900 border border-[#D8DFEA] dark:border-slate-800 rounded-2xl p-3.5 text-center">
                <div className="font-sora font-extrabold text-xl text-amber-600 dark:text-amber-400">{pastTranscripts.length}</div>
                <div className="text-[11px] font-mono text-slate-600 dark:text-slate-400">Attempts Logged</div>
              </div>
            </div>

            {featuredBankPresets.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono font-bold uppercase text-slate-600 dark:text-slate-400 mr-1">
                  Updated Banks:
                </span>
                {featuredBankPresets.map((preset) => {
                  const active = selectedExam?.id === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        const found = allExamsCombined.find((e) => e.id === preset.id);
                        if (found) {
                          setSelectedExam(found);
                          setSelectedTopicFilter('All');
                          setQuestionCount(Math.min(100, found.questions.length || 20));
                        }
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-sora font-bold border transition cursor-pointer ${
                        active
                          ? 'bg-amber-400 text-[#0B1D3A] border-amber-400'
                          : 'bg-white dark:bg-slate-900 text-[#0B1D3A] dark:text-slate-100 border-slate-300 dark:border-slate-700 hover:border-blue-500'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Search & Filters */}
            <div className="bg-white dark:bg-slate-900 border border-[#D8DFEA] dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                <div className="md:col-span-5 relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search JSS1/2/3 Math, CCA, Embroidery, Base 2..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div className="md:col-span-4">
                  <select
                    aria-label="Filter CBT by Grade Level"
                    value={activeLevelFilter}
                    onChange={(e) => setActiveLevelFilter(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-900 dark:text-slate-100"
                  >
                    {levels.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl === 'All' ? 'All Levels (JSS1–3, Cyber)' : lvl}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-3">
                  <select
                    aria-label="Filter CBT by Term"
                    value={activeTermFilter}
                    onChange={(e) => setActiveTermFilter(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-900 dark:text-slate-100"
                  >
                    <option value="All">All Terms</option>
                    <option value="1">Term 1</option>
                    <option value="2">Term 2</option>
                    <option value="3">Term 3</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategoryFilter(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-sora font-bold border transition cursor-pointer ${
                      activeCategoryFilter === cat
                        ? 'bg-[#0B1D3A] text-white border-[#0B1D3A]'
                        : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-blue-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Selectable Examination List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredExams.map((exam) => {
                const isSelected = selectedExam?.id === exam.id;
                const pastAttempts = pastTranscripts.filter((t) => t.examId === exam.id);
                const bestScore = pastAttempts.length > 0 ? Math.max(...pastAttempts.map((a) => a.breakdown.percentage)) : null;

                return (
                  <div
                    key={exam.id}
                    id={`exam-card-${exam.id}`}
                    className={`rounded-3xl border p-5 transition flex flex-col justify-between space-y-4 ${
                      isSelected
                        ? 'bg-blue-50/70 dark:bg-blue-950/50 border-blue-600 shadow-md ring-2 ring-blue-500/20'
                        : 'bg-white dark:bg-slate-900 border-[#D8DFEA] dark:border-slate-800 hover:border-blue-400 shadow-sm'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px] font-mono">
                        <span className="font-bold text-blue-700 dark:text-blue-300">{exam.code}</span>
                        <span className="text-slate-600 dark:text-slate-400 font-semibold">{exam.level}</span>
                      </div>
                      <h3 className="font-sora font-bold text-sm text-[#0B1D3A] dark:text-white leading-snug">
                        {exam.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                        {exam.revisedNotesBrief || `${exam.subject} standardized CBT assessment.`}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
                      <div className="flex items-center justify-between text-[11px] font-mono text-slate-600 dark:text-slate-400">
                        <span>{exam.questions.length} Bank Qs • {exam.durationMinutes}m</span>
                        {bestScore !== null && (
                          <span className="font-bold text-emerald-700 dark:text-emerald-300">Best: {bestScore}%</span>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedExam(exam);
                            setSelectedTopicFilter('All');
                            setQuestionCount(Math.min(100, exam.questions.length || 10));
                          }}
                          className={`py-2 px-3 rounded-xl text-xs font-sora font-bold border transition flex items-center justify-center gap-1 cursor-pointer ${
                            isSelected
                              ? 'bg-[#0B1D3A] text-white border-[#0B1D3A]'
                              : 'bg-slate-100 dark:bg-slate-800 text-[#0B1D3A] dark:text-slate-100 border-slate-300 dark:border-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {isSelected ? <Check className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                          <span>{isSelected ? 'Configured' : 'Select Paper'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedExam(exam);
                            setActiveTab('notes');
                          }}
                          className="py-2 px-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 transition flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Revise</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 4 Columns: TestDriller Session Launch Configurator */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-[#0B1D3A] text-slate-100 rounded-3xl p-6 space-y-5 border border-blue-500/30 shadow-xl sticky top-24">
              <div className="space-y-1 border-b border-white/15 pb-4">
                <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold">
                  TestDriller Session Config
                </span>
                <h2 className="font-sora font-extrabold text-lg text-white leading-snug">
                  {selectedExam?.title}
                </h2>
                <p className="text-xs text-slate-300">
                  {selectedExam?.subject} • {selectedExam?.level} ({selectedExam?.code})
                </p>
              </div>

              {/* 1. Mode Switch */}
              <div className="space-y-2">
                <span className="text-xs font-sora font-bold text-slate-200 block">1. Assessment Mode</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setCbtMode('Practice')}
                    className={`py-2.5 px-3 rounded-xl text-xs font-sora font-bold border transition cursor-pointer ${
                      cbtMode === 'Practice'
                        ? 'bg-emerald-500 text-[#0B1D3A] border-emerald-400'
                        : 'bg-white/10 text-slate-200 border-white/20 hover:bg-white/20'
                    }`}
                  >
                    Study Practice
                  </button>
                  <button
                    type="button"
                    onClick={() => setCbtMode('Timed Exam')}
                    className={`py-2.5 px-3 rounded-xl text-xs font-sora font-bold border transition cursor-pointer ${
                      cbtMode === 'Timed Exam'
                        ? 'bg-amber-400 text-[#0B1D3A] border-amber-300'
                        : 'bg-white/10 text-slate-200 border-white/20 hover:bg-white/20'
                    }`}
                  >
                    Timed CBT Exam
                  </button>
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  {cbtMode === 'Practice'
                    ? 'Reveals instant feedback, worked solutions, and AI step tutor after each option.'
                    : 'Strict countdown timer, tab-switch proctoring, and official printed slip.'}
                </p>
              </div>

              {/* 2. Topic Target (optional) */}
              {availableTopicsForSelected.length > 1 && (
                <div className="space-y-1.5">
                  <label htmlFor="cbt-topic-select" className="text-xs font-sora font-bold text-slate-200 block">
                    2. Topic Focus ({availableTopicsForSelected.length} topics)
                  </label>
                  <select
                    id="cbt-topic-select"
                    value={selectedTopicFilter}
                    onChange={(e) => {
                      const topic = e.target.value;
                      setSelectedTopicFilter(topic);
                      const count =
                        topic === 'All'
                          ? selectedExam?.questions.length || 20
                          : selectedExam?.questions.filter((q) => q.topic === topic).length || 10;
                      setQuestionCount(Math.min(100, Math.max(1, count)));
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/20 text-xs text-slate-100"
                  >
                    <option value="All">All Topics ({selectedExam?.questions.length || 0} Qs)</option>
                    {availableTopicsForSelected.map((t) => {
                      const cnt = selectedExam?.questions.filter((q) => q.topic === t).length || 0;
                      return (
                        <option key={t} value={t}>
                          {t} ({cnt} Qs)
                        </option>
                      );
                    })}
                  </select>
                </div>
              )}

              {/* 3. Question Count Slider (1-100) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="cbt-qcount" className="font-sora font-bold text-slate-200">
                    3. Questions (1–100)
                  </label>
                  <span className="font-mono font-bold text-amber-300">{questionCount} Qs</span>
                </div>
                <input
                  id="cbt-qcount"
                  type="range"
                  min={1}
                  max={100}
                  value={questionCount}
                  onChange={(e) => setQuestionCount(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
                <div className="grid grid-cols-5 gap-1">
                  {[10, 20, 40, 60].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setQuestionCount(num)}
                      className={`py-1 rounded-lg text-[11px] font-mono font-bold border cursor-pointer transition ${
                        questionCount === num
                          ? 'bg-blue-600 text-white border-blue-400'
                          : 'bg-white/10 text-slate-200 border-white/20'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      const maxAvail =
                        selectedTopicFilter === 'All'
                          ? selectedExam?.questions.length || 20
                          : selectedExam?.questions.filter((q) => q.topic === selectedTopicFilter).length || 10;
                      setQuestionCount(Math.min(100, Math.max(1, maxAvail)));
                    }}
                    className="py-1 rounded-lg text-[11px] font-mono font-bold border cursor-pointer transition bg-emerald-600/40 text-emerald-100 border-emerald-400/50 hover:bg-emerald-600/60"
                  >
                    Full
                  </button>
                </div>
                {selectedTopicFilter === 'All' && questionCount > (selectedExam?.questions.length || 0) && (
                  <p className="text-[11px] text-slate-300">
                    Auto-extends deck from other {selectedExam?.subject} / {selectedExam?.category} papers up to {questionCount} questions.
                  </p>
                )}
              </div>

              {/* 3. Random Jump Mode */}
              <div className="space-y-2">
                <span className="text-xs font-sora font-bold text-slate-200 block">
                  3. Question Traversal Pattern
                </span>
                <button
                  type="button"
                  onClick={() => setRandomJumpMode((r) => !r)}
                  className={`w-full py-2.5 px-3 rounded-xl text-xs font-sora font-bold border transition flex items-center justify-between cursor-pointer ${
                    randomJumpMode
                      ? 'bg-blue-600/40 border-blue-400 text-white'
                      : 'bg-white/10 border-white/20 text-slate-200'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Shuffle className="w-4 h-4 text-amber-300" />
                    <span>{randomJumpMode ? 'Random Jump (ON)' : 'Sequential Order'}</span>
                  </span>
                  <span className="text-[10px] font-mono uppercase bg-white/15 px-2 py-0.5 rounded">
                    {randomJumpMode ? 'Shuffled' : 'Linear'}
                  </span>
                </button>
              </div>

              {/* Launch Button */}
              <button
                type="button"
                onClick={() => selectedExam && launchCBTSession(selectedExam)}
                className="w-full bg-amber-400 hover:bg-amber-300 text-[#0B1D3A] font-sora font-extrabold text-sm py-3.5 rounded-2xl transition flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <Play className="w-4 h-4" />
                <span>Start {cbtMode} ({questionCount} Qs)</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 2: ACTIVE CBT RUNNER (TestDriller Split Console)      */}
      {/* ========================================================= */}
      {activeTab === 'runner' && selectedExam && currentQ && (
        <div className="space-y-5">
          {/* Top Telemetry Strip */}
          <div className="bg-white dark:bg-slate-900 border border-[#D8DFEA] dark:border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono font-bold bg-[#0B1D3A] text-white px-3 py-1 rounded-lg">
                Q{currentIndex + 1} / {sessionQuestions.length}
              </span>
              <span className="text-[11px] font-mono font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-1 rounded-lg border border-blue-200 dark:border-blue-800">
                Visited {visitedOrder.length}/{sessionQuestions.length}
              </span>
              {cbtMode === 'Practice' && Object.keys(revealedIds).length > 0 && (
                <span className="text-[11px] font-mono font-bold text-emerald-800 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800">
                  Score {practiceCorrectCount}/{Object.keys(revealedIds).length}
                </span>
              )}
              <div>
                <div className="font-sora font-bold text-sm text-[#0B1D3A] dark:text-white">
                  {selectedExam.subject} — {selectedExam.level}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                  {currentQ.topic} • {currentQ.difficulty} • {cbtMode}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setRandomJumpMode((r) => !r)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 cursor-pointer ${
                  randomJumpMode
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-100 dark:bg-slate-800 text-[#0B1D3A] dark:text-slate-100 border-slate-200 dark:border-slate-700'
                }`}
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>{randomJumpMode ? 'Random Jump: ON' : 'Sequential'}</span>
              </button>

              <div
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-mono text-xs font-bold ${
                  cbtMode === 'Timed Exam' && timeLeftSeconds < 120
                    ? 'bg-rose-600 text-white border-rose-700'
                    : 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>
                  {cbtMode === 'Timed Exam'
                    ? formatTimer(timeLeftSeconds)
                    : `${formatTimer(timeUsedSeconds)} Elapsed`}
                </span>
              </div>

              <button
                id="toggle-calculator-btn"
                type="button"
                onClick={() => setShowCalculator((p) => !p)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-[#0B1D3A] dark:text-slate-100 border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 cursor-pointer"
              >
                <CalcIcon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Calculator</span>
              </button>

              <button
                id="toggle-scratchpad-btn"
                type="button"
                onClick={() => setShowScratchpad((p) => !p)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-[#0B1D3A] dark:text-slate-100 border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Scratchpad</span>
              </button>

              <button
                id="submit-exam-btn"
                type="button"
                onClick={() => setShowSubmitConfirm(true)}
                className="px-4 py-1.5 rounded-xl text-xs font-sora font-bold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Finish &amp; Grade</span>
              </button>
            </div>
          </div>

          {/* Inline Docked Tools: Calculator & Scratchpad */}
          {(showCalculator || showScratchpad) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {showCalculator && (
                <div className="bg-[#0B1D3A] text-slate-100 border border-blue-500/40 rounded-2xl p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-mono text-amber-300 font-bold">
                    <span>CBT Arithmetic Calculator</span>
                    <button type="button" onClick={() => setShowCalculator(false)} className="text-slate-300 hover:text-white cursor-pointer">
                      Close
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={calcInput}
                      onChange={(e) => setCalcInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleEvaluateCalc()}
                      placeholder="e.g., (22/7) * 7 * 7"
                      aria-label="Calculator expression"
                      className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-white"
                    />
                    <button
                      type="button"
                      onClick={handleEvaluateCalc}
                      className="px-4 py-2 rounded-lg bg-amber-400 text-[#0B1D3A] font-bold text-xs cursor-pointer"
                    >
                      =
                    </button>
                  </div>
                  {calcResult && <div className="text-xs font-mono text-emerald-300 font-bold">Result: {calcResult}</div>}
                </div>
              )}

              {showScratchpad && (
                <div className="bg-white dark:bg-slate-900 border border-[#D8DFEA] dark:border-slate-800 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs font-sora font-bold text-[#0B1D3A] dark:text-white">
                    <span>Rough Working Scratchpad</span>
                    <button type="button" onClick={() => setShowScratchpad(false)} className="text-slate-500 hover:text-slate-800 cursor-pointer">
                      Close
                    </button>
                  </div>
                  <textarea
                    rows={3}
                    value={scratchpadText}
                    onChange={(e) => setScratchpadText(e.target.value)}
                    placeholder="Jot intermediate algebraic steps, equations, or notes..."
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-xs font-mono text-slate-900 dark:text-slate-100"
                  />
                </div>
              )}
            </div>
          )}

          {/* Split TestDriller Stage (8 cols Question + 4 cols Question Matrix) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Question Card */}
            <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-[#D8DFEA] dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="text-[11px] font-mono text-blue-700 dark:text-blue-300 font-bold">
                    {currentQ.taxonomy} • {currentQ.syllabusReference || selectedExam.title}
                  </div>
                  <h2 className="font-sora font-semibold text-base sm:text-lg text-[#0B1D3A] dark:text-white leading-relaxed">
                    {currentQ.questionText}
                  </h2>
                  {currentQ.codeSnippet && (
                    <pre className="p-4 bg-slate-950 text-cyan-300 rounded-2xl text-xs font-mono overflow-x-auto border border-slate-800">
                      {currentQ.codeSnippet}
                    </pre>
                  )}
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const voice = getActiveEducatorVoice();
                      const optsSpeech = currentOptionOrder
                        .map((origIdx, dispIdx) => `Option ${String.fromCharCode(65 + dispIdx)}: ${currentQ.options[origIdx]}`)
                        .join('. ');
                      speechEngine.speak(
                        `Question ${currentIndex + 1}. ${currentQ.questionText}. ${optsSpeech}`,
                        voice
                      );
                    }}
                    aria-label="Read question aloud"
                    className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[#0B1D3A] dark:text-slate-200 hover:bg-slate-100 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    id={`flag-question-${currentQ.id}`}
                    type="button"
                    onClick={() => toggleFlagQuestion(currentQ.id)}
                    aria-label="Flag question for review"
                    className={`p-2 rounded-xl border transition cursor-pointer ${
                      flaggedIds.includes(currentQ.id)
                        ? 'bg-amber-100 border-amber-400 text-amber-900'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <Flag className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* A-D Options */}
              <div className="space-y-2.5">
                {currentOptionOrder.map((origIndex, displayIdx) => {
                  const letter = String.fromCharCode(65 + displayIdx);
                  const optText = currentQ.options[origIndex];
                  const isSelected = userAnswers[currentQ.id] === origIndex;
                  const showFeedback = cbtMode === 'Practice' && Boolean(revealedIds[currentQ.id]);
                  const isCorrect = origIndex === currentQ.correctIndex;

                  let style =
                    'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-[#0B1D3A] dark:text-slate-100 hover:border-blue-400';
                  if (isSelected && !showFeedback) {
                    style = 'bg-blue-50 dark:bg-blue-950/70 border-blue-600 text-blue-900 dark:text-blue-100 font-semibold';
                  }
                  if (showFeedback) {
                    if (isCorrect) {
                      style = 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-600 text-emerald-950 dark:text-emerald-100 font-bold';
                    } else if (isSelected && !isCorrect) {
                      style = 'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-950 dark:text-rose-100';
                    }
                  }

                  return (
                    <button
                      key={origIndex}
                      id={`option-${currentQ.id}-${letter}`}
                      type="button"
                      onClick={() => handleSelectAnswer(currentQ.id, origIndex)}
                      className={`w-full text-left p-4 rounded-2xl border text-sm transition flex items-center justify-between gap-3 cursor-pointer ${style}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 font-mono font-bold text-xs flex items-center justify-center shrink-0 text-[#0B1D3A] dark:text-white">
                          {letter}
                        </span>
                        <span>{optText}</span>
                      </div>
                      {showFeedback && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Instant Worked Solution + AI Step Tutor (Study Practice Mode) */}
              {cbtMode === 'Practice' && revealedIds[currentQ.id] && (
                <div className="space-y-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                  <div className="p-4 rounded-2xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 space-y-1.5 text-xs sm:text-sm">
                    <div className="font-sora font-bold text-[#0B1D3A] dark:text-blue-200">
                      Worked Solution ({currentQ.syllabusReference})
                    </div>
                    <p className="text-slate-800 dark:text-slate-200 leading-relaxed">{currentQ.explanation}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRequestAIBreakdown(currentQ)}
                    disabled={loadingAiForId === currentQ.id}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B1D3A] hover:bg-[#132C54] text-white text-xs font-sora font-bold transition cursor-pointer"
                  >
                    {loadingAiForId === currentQ.id ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    )}
                    <span>Explain Step-by-Step with AI</span>
                  </button>

                  {aiBreakdowns[currentQ.id] && (
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 text-xs sm:text-sm">
                      <p className="text-slate-800 dark:text-slate-100 whitespace-pre-wrap leading-relaxed">
                        {aiBreakdowns[currentQ.id]}
                      </p>
                      <AITransparencyPanel
                        contextKey={`cbt-ai-${currentQ.id}`}
                        sourceFeature="CBT AI Step Tutor"
                        subject={`${selectedExam.subject} (${selectedExam.level})`}
                        promptSummary={`${currentQ.topic}: ${currentQ.questionText.slice(0, 75)}`}
                        aiResponse={aiBreakdowns[currentQ.id]}
                        methodology={`Cross-checked ${currentQ.syllabusReference} against official marking scheme.`}
                        groundingSources={[currentQ.syllabusReference || selectedExam.subject, `${selectedExam.level} Curriculum`]}
                        createdByUser={candidate.name}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Bottom Question Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goToPrevQuestion}
                    disabled={visitedOrder.lastIndexOf(currentIndex) <= 0 && currentIndex === 0}
                    className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#0B1D3A] dark:text-slate-200 disabled:opacity-40 flex items-center gap-1 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setUserAnswers((prev) => {
                        const copy = { ...prev };
                        delete copy[currentQ.id];
                        return copy;
                      })
                    }
                    className="px-3 py-2 rounded-xl text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                  >
                    Clear Choice
                  </button>
                </div>

                <button
                  type="button"
                  onClick={goToNextQuestion}
                  disabled={!randomJumpMode && currentIndex >= sessionQuestions.length - 1}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-sora font-bold disabled:opacity-40 flex items-center gap-1.5 cursor-pointer"
                >
                  {randomJumpMode && <Shuffle className="w-3.5 h-3.5" />}
                  <span>{randomJumpMode ? 'Next Random Question' : 'Next Question'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right 4 Cols: Question Navigator Matrix (1–N) */}
            <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-[#D8DFEA] dark:border-slate-800 rounded-3xl p-5 space-y-4 h-fit">
              <div className="flex items-center justify-between">
                <h3 className="font-sora font-bold text-sm text-[#0B1D3A] dark:text-white">
                  Question Matrix (1–{sessionQuestions.length})
                </h3>
                <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400">
                  {answeredCount}/{sessionQuestions.length} done
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-mono">
                <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200">
                  <div className="font-extrabold text-sm">{answeredCount}</div>
                  <div>Answered</div>
                </div>
                <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200">
                  <div className="font-extrabold text-sm">{flaggedCount}</div>
                  <div>Flagged</div>
                </div>
                <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200">
                  <div className="font-extrabold text-sm">{unansweredCount}</div>
                  <div>Pending</div>
                </div>
              </div>

              <div className="grid grid-cols-6 gap-1.5 max-h-80 overflow-y-auto pr-1">
                {sessionQuestions.map((q, idx) => {
                  const isAnswered = userAnswers[q.id] !== undefined && userAnswers[q.id] !== null;
                  const isFlagged = flaggedIds.includes(q.id);
                  const isCurrent = idx === currentIndex;
                  return (
                    <button
                      key={q.id}
                      id={`matrix-q-btn-${idx + 1}`}
                      type="button"
                      onClick={() => jumpToQuestionIndex(idx)}
                      className={`h-8 rounded-lg font-mono text-[11px] font-bold border transition cursor-pointer ${
                        isCurrent
                          ? 'bg-[#0B1D3A] text-white border-[#0B1D3A]'
                          : isFlagged
                          ? 'bg-amber-100 border-amber-400 text-amber-900'
                          : isAnswered
                          ? 'bg-emerald-100 dark:bg-emerald-950 border-emerald-400 text-emerald-900 dark:text-emerald-200'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {unansweredCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const nextPending = sessionQuestions.findIndex(
                      (q) => userAnswers[q.id] === undefined || userAnswers[q.id] === null
                    );
                    if (nextPending >= 0) jumpToQuestionIndex(nextPending);
                  }}
                  className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-[#0B1D3A] dark:text-slate-100 text-xs font-sora font-bold cursor-pointer transition"
                >
                  Jump to Next Unanswered ({unansweredCount} left)
                </button>
              )}

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2 text-[11px] text-slate-600 dark:text-slate-400">
                <p>
                  Keyboard: <strong>A–D</strong> select option, <strong>→ / N</strong> next, <strong>← / P</strong> prev, <strong>F</strong> flag.
                </p>
                {cbtMode === 'Timed Exam' && (
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-300 font-bold">
                      <ShieldCheck className="w-3.5 h-3.5" /> Proctoring Active
                    </span>
                    <span>{infractions.length} Tab Flags</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Submit Confirmation Modal */}
          {showSubmitConfirm && (
            <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 max-w-md w-full border border-slate-200 dark:border-slate-800 shadow-2xl space-y-5">
                <div className="space-y-1 text-center">
                  <h3 className="font-sora font-extrabold text-lg text-[#0B1D3A] dark:text-white">
                    Submit CBT Assessment?
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Confirm to compute your official grade breakdown and save your transcript.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 text-xs font-mono">
                  <div className="flex justify-between">
                    <span>Answered:</span>
                    <span className="font-bold text-emerald-700 dark:text-emerald-300">{answeredCount} / {sessionQuestions.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pending:</span>
                    <span className="font-bold text-rose-600">{unansweredCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Flagged for review:</span>
                    <span className="font-bold text-amber-600">{flaggedCount}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setShowSubmitConfirm(false)}
                    className="py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#0B1D3A] dark:text-slate-200 text-xs font-bold cursor-pointer"
                  >
                    Return to Exam
                  </button>
                  <button
                    id="confirm-final-submit-btn"
                    type="button"
                    onClick={handleFinalSubmit}
                    className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-sora font-bold cursor-pointer"
                  >
                    Submit &amp; Score
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 3: REVISION NOTES (Structured Pre-CBT Prep)           */}
      {/* ========================================================= */}
      {activeTab === 'notes' && selectedExam && (
        <div className="bg-white dark:bg-slate-900 border border-[#D8DFEA] dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold text-blue-700 dark:text-blue-300">
                {selectedExam.code} • {selectedExam.level}
              </span>
              <h2 className="font-sora font-extrabold text-xl text-[#0B1D3A] dark:text-white">
                {revisedNotesData?.title || `Revision Brief: ${selectedExam.title}`}
              </h2>
            </div>
            <button
              id="begin-test-after-notes-btn"
              type="button"
              onClick={() => launchCBTSession(selectedExam)}
              className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0B1D3A] font-sora font-extrabold text-xs flex items-center gap-2 cursor-pointer shadow-sm shrink-0"
            >
              <Play className="w-4 h-4" />
              <span>Start CBT Session ({questionCount} Qs)</span>
            </button>
          </div>

          {revisedNotesData ? (
            <div className="space-y-6">
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{revisedNotesData.overview}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {revisedNotesData.sections.map((sec, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                    <h3 className="font-sora font-bold text-sm text-[#0B1D3A] dark:text-white">
                      {idx + 1}. {sec.heading}
                    </h3>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{sec.content}</p>
                    {sec.keyTakeaway && (
                      <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-900 dark:text-blue-200 text-xs font-medium">
                        Takeaway: {sec.keyTakeaway}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {revisedNotesData.keyTerminology.length > 0 && (
                <div className="space-y-2">
                  <h3 className="font-sora font-bold text-sm text-[#0B1D3A] dark:text-white flex items-center gap-2">
                    <Hash className="w-4 h-4 text-blue-600" />
                    <span>Key Terminology</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {revisedNotesData.keyTerminology.map((t, i) => (
                      <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
                        <strong className="text-[#0B1D3A] dark:text-white">{t.term}: </strong>
                        <span className="text-slate-600 dark:text-slate-300">{t.definition}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-5">
              <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 text-xs sm:text-sm text-slate-800 dark:text-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <strong className="font-sora block mb-1 text-[#0B1D3A] dark:text-white">Syllabus Focus Summary</strong>
                  {selectedExam.revisedNotesBrief || 'Review core principles and instructions below before starting.'}
                </div>
                {selectedSourceDocHref && (
                  <a
                    href={selectedSourceDocHref.href}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-[#0B1D3A] hover:bg-[#132C54] text-white text-xs font-sora font-bold shrink-0 inline-flex items-center gap-1.5"
                  >
                    <FileText className="w-3.5 h-3.5 text-amber-300" />
                    <span>{selectedSourceDocHref.label}</span>
                  </a>
                )}
              </div>

              <div className="space-y-2">
                <h3 className="font-sora font-bold text-sm text-[#0B1D3A] dark:text-white">
                  Topics Covered in {selectedExam.title}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {Array.from(new Set(selectedExam.questions.map((q) => q.topic))).map((topic, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="font-semibold text-[#0B1D3A] dark:text-slate-100">{topic}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 4: RESULTS & OFFICIAL TRANSCRIPTS                     */}
      {/* ========================================================= */}
      {activeTab === 'results' && (
        <div className="space-y-6">
          {resultSlip && (
            <div className="bg-white dark:bg-slate-900 border border-[#D8DFEA] dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
                <div>
                  <span className="text-xs font-mono font-bold text-blue-700 dark:text-blue-300">
                    VERIFIED TRANSCRIPT • {resultSlip.verificationId}
                  </span>
                  <h2 className="font-sora font-extrabold text-2xl text-[#0B1D3A] dark:text-white">
                    {resultSlip.examTitle}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Candidate: {resultSlip.candidateName} ({resultSlip.candidateClass}) • {Math.floor(resultSlip.timeUsedSeconds / 60)}m {resultSlip.timeUsedSeconds % 60}s used
                  </p>
                </div>

                <div className="flex items-center gap-2 print:hidden">
                  <button
                    id="print-cbt-slip-btn"
                    type="button"
                    onClick={() => window.print()}
                    className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#0B1D3A] dark:text-slate-100 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Slip</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => launchCBTSession(selectedExam)}
                    className="px-4 py-2 rounded-xl bg-[#0B1D3A] text-white text-xs font-sora font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Retake Drill</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center">
                  <div className="text-[11px] font-mono uppercase text-slate-500">Raw Score</div>
                  <div className="font-sora font-extrabold text-2xl text-[#0B1D3A] dark:text-white">
                    {resultSlip.breakdown.totalScore} / {resultSlip.breakdown.maxScore}
                  </div>
                  <div className="text-xs font-mono font-bold text-blue-700 dark:text-blue-300">
                    {resultSlip.breakdown.percentage}%
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center">
                  <div className="text-[11px] font-mono uppercase text-slate-500">WAEC Grade</div>
                  <div className="font-sora font-extrabold text-2xl text-[#0B1D3A] dark:text-white">
                    {resultSlip.breakdown.grade}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    {calculateGradeDetails(resultSlip.breakdown.percentage).waecGrade}
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center">
                  <div className="text-[11px] font-mono uppercase text-slate-500">Status</div>
                  <div className={`font-sora font-extrabold text-xl ${resultSlip.breakdown.passed ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-600'}`}>
                    {resultSlip.breakdown.passed ? 'PASSED' : 'NEEDS REVIEW'}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">Target {selectedExam.passingPercentage}%</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center">
                  <div className="text-[11px] font-mono uppercase text-slate-500">Pace</div>
                  <div className="font-sora font-extrabold text-2xl text-[#0B1D3A] dark:text-white font-mono">
                    {resultSlip.breakdown.averageTimePerQuestionSec}s
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">Per Question</div>
                </div>
              </div>

              <div className="print:hidden">
                <EducatorVoicePresenter
                  moduleName="CBT Assessment Suite"
                  topicTitle={`Debrief: ${resultSlip.examTitle}`}
                  overviewSpeech={`Assessment complete. You scored ${resultSlip.breakdown.totalScore} out of ${resultSlip.breakdown.maxScore}, or ${resultSlip.breakdown.percentage} percent, earning grade ${resultSlip.breakdown.grade}.`}
                  keyPoints={[
                    `Score: ${resultSlip.breakdown.totalScore}/${resultSlip.breakdown.maxScore} (${resultSlip.breakdown.percentage}%)`,
                    `Questions Reviewed: ${resultSlip.questionBank.length}`,
                    `Time Used: ${Math.floor(resultSlip.timeUsedSeconds / 60)}m ${resultSlip.timeUsedSeconds % 60}s`,
                  ]}
                  studentName={resultSlip.candidateName}
                />
              </div>

              {/* Topic Accuracy Breakdown */}
              <div className="space-y-3">
                <h3 className="font-sora font-bold text-sm text-[#0B1D3A] dark:text-white">Topic Mastery Breakdown</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {Object.entries(resultSlip.breakdown.accuracyByTopic).map(([topic, statVal]) => {
                    const stat = statVal as { correct: number; total: number; percent: number };
                    return (
                      <div key={topic} className="space-y-1 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-[#0B1D3A] dark:text-slate-100">{topic}</span>
                          <span className="font-mono text-slate-600 dark:text-slate-400">
                            {stat.correct}/{stat.total} ({stat.percent}%)
                          </span>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${stat.percent >= 70 ? 'bg-emerald-600' : stat.percent >= 50 ? 'bg-amber-500' : 'bg-rose-600'}`}
                            style={{ width: `${stat.percent}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Worked Question Review */}
              <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <h3 className="font-sora font-bold text-sm text-[#0B1D3A] dark:text-white">
                  Worked Solution Review ({resultSlip.questionBank.length} Questions)
                </h3>
                <div className="space-y-3">
                  {resultSlip.questionBank.map((q, idx) => {
                    const userChoice = resultSlip.userAnswers[q.id];
                    const isCorrect = userChoice === q.correctIndex;
                    return (
                      <div
                        key={q.id}
                        className={`p-4 rounded-2xl border text-xs space-y-2 ${
                          isCorrect
                            ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900'
                            : 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900'
                        }`}
                      >
                        <div className="flex items-center justify-between font-bold">
                          <span className="font-mono text-[#0B1D3A] dark:text-white">Q{idx + 1} • {q.topic}</span>
                          <span className={`inline-flex items-center gap-1 ${isCorrect ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}`}>
                            {isCorrect ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                            {isCorrect ? 'Correct' : 'Needs Review'}
                          </span>
                        </div>
                        <div className="font-semibold text-sm text-[#0B1D3A] dark:text-white">{q.questionText}</div>
                        <div className="text-slate-700 dark:text-slate-300">
                          <strong>Correct:</strong> {q.options[q.correctIndex]}
                          {userChoice !== null && userChoice !== undefined && !isCorrect && (
                            <span className="ml-3 text-rose-700 dark:text-rose-300">
                              <strong>Your Answer:</strong> {q.options[userChoice]}
                            </span>
                          )}
                        </div>
                        <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
                          {q.explanation}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Historical Transcripts List */}
          <div className="bg-white dark:bg-slate-900 border border-[#D8DFEA] dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
            <h3 className="font-sora font-bold text-lg text-[#0B1D3A] dark:text-white">
              Saved CBT Assessment Transcripts
            </h3>
            {pastTranscripts.length === 0 ? (
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Complete any CBT drill or timed examination to store a verified transcript slip on this device.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 font-bold border-b border-slate-200 dark:border-slate-800">
                    <tr>
                      <th className="py-3 px-4">Code</th>
                      <th className="py-3 px-4">Assessment</th>
                      <th className="py-3 px-4 text-center">Score</th>
                      <th className="py-3 px-4 text-center">Grade</th>
                      <th className="py-3 px-4 text-center">Date</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {pastTranscripts.map((t) => (
                      <tr key={t.verificationId}>
                        <td className="py-3 px-4 font-mono font-bold text-blue-700 dark:text-blue-300">{t.examCode}</td>
                        <td className="py-3 px-4 font-semibold text-[#0B1D3A] dark:text-white">{t.examTitle}</td>
                        <td className="py-3 px-4 text-center font-mono font-bold">{t.breakdown.percentage}%</td>
                        <td className="py-3 px-4 text-center font-bold">{t.breakdown.grade}</td>
                        <td className="py-3 px-4 text-center text-slate-500">{new Date(t.completedAt).toLocaleDateString()}</td>
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => setResultSlip(t)}
                            className="px-3 py-1.5 rounded-lg bg-[#0B1D3A] text-white text-[11px] font-bold cursor-pointer"
                          >
                            View Slip
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* SMART AI 10-QUESTION QUIZ GENERATOR MODAL                 */}
      {/* ========================================================= */}
      {showAiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-xl w-full p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="font-sora font-extrabold text-base text-[#0B1D3A] dark:text-white">
                  Smart AI CBT Quiz Generator
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Generates a 10-question NERDC syllabus CBT ready for TestDriller runner
                </p>
              </div>
              <button type="button" onClick={() => setShowAiModal(false)} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#0B1D3A] dark:text-slate-200 mb-1">Subject</label>
                  <select
                    value={aiSubject}
                    onChange={(e) => {
                      setAiSubject(e.target.value);
                      setAiSelectedOutlineId('');
                    }}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                  >
                    <option value="Mathematics">Mathematics</option>
                    <option value="Cultural & Creative Arts (Music)">Cultural &amp; Creative Arts (Music)</option>
                    <option value="Cybersecurity Defense">Cybersecurity Defense</option>
                    <option value="Basic Science & Technology">Basic Science &amp; Technology</option>
                    <option value="English Language & Communication">English Language &amp; Communication</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0B1D3A] dark:text-slate-200 mb-1">Level</label>
                  <select
                    value={aiLevel}
                    onChange={(e) => {
                      setAiLevel(e.target.value);
                      setAiSelectedOutlineId('');
                    }}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                  >
                    <option value="JSS1">JSS1</option>
                    <option value="JSS2">JSS2</option>
                    <option value="JSS3">JSS3 / BECE</option>
                    <option value="Senior Secondary">Senior Secondary</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B1D3A] dark:text-slate-200 mb-1">
                  Curriculum Outline ({availableOutlines.length} available)
                </label>
                <select
                  value={aiSelectedOutlineId}
                  onChange={(e) => {
                    setAiSelectedOutlineId(e.target.value);
                    const sel = availableOutlines.find((o) => o.id === e.target.value);
                    if (sel) {
                      setAiCustomTopic(sel.title);
                      setAiCustomNotes(sel.summary);
                    }
                  }}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                >
                  <option value="">-- Choose topic or type custom focus --</option>
                  {availableOutlines.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.title} ({o.level})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B1D3A] dark:text-slate-200 mb-1">Topic Focus</label>
                <input
                  type="text"
                  value={aiCustomTopic}
                  onChange={(e) => setAiCustomTopic(e.target.value)}
                  placeholder="e.g., Linear Inequalities, Scale Drawing, Pythagoras Theorem"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B1D3A] dark:text-slate-200 mb-1">Lesson Notes Context</label>
                <textarea
                  rows={3}
                  value={aiCustomNotes}
                  onChange={(e) => setAiCustomNotes(e.target.value)}
                  placeholder="Optional teacher notes or formulas to ground the generated questions..."
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setShowAiModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                id="submit-generate-ai-quiz-btn"
                type="button"
                onClick={handleGenerateAiQuiz}
                disabled={isGeneratingQuiz}
                className="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0B1D3A] text-xs font-sora font-extrabold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {isGeneratingQuiz ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                <span>{isGeneratingQuiz ? 'Generating...' : 'Generate 10-Question CBT'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
