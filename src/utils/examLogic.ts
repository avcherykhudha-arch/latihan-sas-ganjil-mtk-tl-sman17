import { EXAM_DURATION_SECONDS, TOTAL_QUESTIONS } from '../data/questions';
import type {
  ExamSession,
  OptionLetter,
  QuestionItem,
  ScoreSummary,
  StudentIdentity,
} from '../types/exam';

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

const STORAGE_PREFIX = 'sman17_sas_mtk_tl_xii_2026_v1:';
const LAST_ACTIVE_KEY = `${STORAGE_PREFIX}last_active_key`;

export function normalizeText(value: string): string {
  return value.trim().replace(/\s+/g, ' ');
}

export function buildSessionKey(student: StudentIdentity): string {
  const normName = normalizeText(student.fullName).toLowerCase();
  const normClass = normalizeText(student.className).toLowerCase();
  return `${STORAGE_PREFIX}${encodeURIComponent(normName)}__${encodeURIComponent(normClass)}`;
}

export function validateStudentIdentity(student: StudentIdentity): {
  valid: boolean;
  errors: { fullName?: string; className?: string };
} {
  const errors: { fullName?: string; className?: string } = {};
  const name = normalizeText(student.fullName);
  const cls = normalizeText(student.className);

  if (name.length < 2) {
    errors.fullName = 'Nama lengkap wajib diisi (minimal 2 karakter).';
  }
  if (cls.length < 2) {
    errors.className = 'Kelas wajib diisi (contoh: XII F1 atau XII IPA 1).';
  }

  return {
    valid: !errors.fullName && !errors.className,
    errors,
  };
}

export function createFreshSession(student: StudentIdentity, nowMs = Date.now()): ExamSession {
  const cleanStudent: StudentIdentity = {
    fullName: normalizeText(student.fullName),
    className: normalizeText(student.className),
  };
  return {
    version: 1,
    student: cleanStudent,
    sessionKey: buildSessionKey(cleanStudent),
    answers: {},
    currentQuestionNumber: 1,
    remainingSeconds: EXAM_DURATION_SECONDS,
    lastTickAt: nowMs,
    status: 'in_progress',
  };
}

export function computeAdjustedRemainingSeconds(
  session: ExamSession,
  nowMs = Date.now()
): number {
  if (session.status === 'submitted') {
    return session.remainingSeconds;
  }
  const elapsedSec = Math.max(0, Math.floor((nowMs - session.lastTickAt) / 1000));
  return Math.max(0, session.remainingSeconds - elapsedSec);
}

export function saveStudentSession(session: ExamSession, storage: StorageLike): void {
  try {
    storage.setItem(session.sessionKey, JSON.stringify(session));
    storage.setItem(LAST_ACTIVE_KEY, session.sessionKey);
  } catch {
    // Ignore storage quota issues gracefully
  }
}

export function loadStudentSession(
  student: StudentIdentity,
  storage: StorageLike,
  nowMs = Date.now()
): ExamSession | null {
  const key = buildSessionKey(student);
  try {
    const raw = storage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ExamSession;
    if (!parsed || parsed.sessionKey !== key) return null;

    if (parsed.status === 'in_progress') {
      const adjusted = computeAdjustedRemainingSeconds(parsed, nowMs);
      return {
        ...parsed,
        remainingSeconds: adjusted,
        lastTickAt: nowMs,
      };
    }
    return parsed;
  } catch {
    return null;
  }
}

export function loadLastActiveSession(
  storage: StorageLike,
  nowMs = Date.now()
): ExamSession | null {
  try {
    const lastKey = storage.getItem(LAST_ACTIVE_KEY);
    if (!lastKey) return null;
    const raw = storage.getItem(lastKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ExamSession;
    if (!parsed || !parsed.student) return null;

    if (parsed.status === 'in_progress') {
      const adjusted = computeAdjustedRemainingSeconds(parsed, nowMs);
      return {
        ...parsed,
        remainingSeconds: adjusted,
        lastTickAt: nowMs,
      };
    }
    return parsed;
  } catch {
    return null;
  }
}

export function resetStudentSession(sessionKey: string, storage: StorageLike): void {
  try {
    storage.removeItem(sessionKey);
    if (storage.getItem(LAST_ACTIVE_KEY) === sessionKey) {
      storage.removeItem(LAST_ACTIVE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function updateAnswerInSession(
  session: ExamSession,
  questionId: number,
  option: OptionLetter,
  nowMs = Date.now()
): ExamSession {
  if (session.status === 'submitted') {
    return session;
  }
  return {
    ...session,
    answers: {
      ...session.answers,
      [questionId]: option,
    },
    lastTickAt: nowMs,
  };
}

export function calculateScoreSummary(
  questions: QuestionItem[],
  answers: Partial<Record<number, OptionLetter>>
): ScoreSummary {
  const totalQuestions = questions.length;
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  for (const q of questions) {
    const picked = answers[q.id];
    if (!picked) {
      unansweredCount += 1;
    } else if (picked === q.correctOption) {
      correctCount += 1;
    } else {
      wrongCount += 1;
    }
  }

  const rawScore = totalQuestions > 0 ? (correctCount / totalQuestions) * 100 : 0;
  const score = Math.round(rawScore * 100) / 100;
  const accuracyPercent = score;

  return {
    correctCount,
    wrongCount,
    unansweredCount,
    totalQuestions,
    score,
    accuracyPercent,
  };
}

export function submitExamSession(
  session: ExamSession,
  questions: QuestionItem[],
  nowMs = Date.now()
): ExamSession {
  if (session.status === 'submitted' && session.scoreSummary) {
    return session;
  }
  const scoreSummary = calculateScoreSummary(questions, session.answers);
  return {
    ...session,
    status: 'submitted',
    submittedAt: nowMs,
    lastTickAt: nowMs,
    scoreSummary,
  };
}

export function formatTimer(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(clamped / 60);
  const seconds = clamped % 60;
  const mm = String(minutes).padStart(2, '0');
  const ss = String(seconds).padStart(2, '0');
  return `${mm}:${ss}`;
}

export function countAnswered(answers: Partial<Record<number, OptionLetter>>): number {
  let count = 0;
  for (let i = 1; i <= TOTAL_QUESTIONS; i++) {
    if (answers[i]) count += 1;
  }
  return count;
}
