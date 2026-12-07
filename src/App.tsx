import React from 'react';
import { ExamView } from './components/ExamView';
import { IntroView } from './components/IntroView';
import { LoginView } from './components/LoginView';
import { ResultView } from './components/ResultView';
import { ReviewView } from './components/ReviewView';
import { ALL_QUESTIONS, TOTAL_QUESTIONS } from './data/questions';
import type { AppScreen, ExamSession, OptionLetter, StudentIdentity } from './types/exam';
import {
  createFreshSession,
  loadLastActiveSession,
  loadStudentSession,
  resetStudentSession,
  saveStudentSession,
  submitExamSession,
  updateAnswerInSession,
} from './utils/examLogic';
import { mrJoNarrator } from './utils/narrator';

function getStorage(): Storage {
  return window.localStorage;
}

export default function App() {
  const [screen, setScreen] = React.useState<AppScreen>('login');
  const [session, setSession] = React.useState<ExamSession | null>(null);
  const [pendingSession, setPendingSession] = React.useState<ExamSession | null>(null);
  const [pendingIdentity, setPendingIdentity] = React.useState<StudentIdentity | null>(null);

  // Check ?autostart=1 or restore last active session smoothly
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      const demoStudent: StudentIdentity = {
        fullName: 'Siswa Latihan',
        className: 'XII F1',
      };
      const existing = loadStudentSession(demoStudent, getStorage());
      const active = existing && existing.status === 'in_progress'
        ? existing
        : createFreshSession(demoStudent);
      saveStudentSession(active, getStorage());
      setSession(active);
      setScreen('exam');
      return;
    }

    const last = loadLastActiveSession(getStorage());
    if (last) {
      setPendingIdentity(last.student);
      setPendingSession(last);
    }
  }, []);

  // Countdown timer for active exam
  React.useEffect(() => {
    if (screen !== 'exam' || !session || session.status !== 'in_progress') {
      return;
    }

    const interval = window.setInterval(() => {
      setSession((prev) => {
        if (!prev || prev.status !== 'in_progress') return prev;
        const nextRemaining = Math.max(0, prev.remainingSeconds - 1);
        const now = Date.now();
        if (nextRemaining <= 0) {
          mrJoNarrator.stop();
          const submitted = submitExamSession(
            { ...prev, remainingSeconds: 0, lastTickAt: now },
            ALL_QUESTIONS,
            now
          );
          saveStudentSession(submitted, getStorage());
          setScreen('result');
          return submitted;
        }
        const updated: ExamSession = {
          ...prev,
          remainingSeconds: nextRemaining,
          lastTickAt: now,
        };
        saveStudentSession(updated, getStorage());
        return updated;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [screen, session?.status]);

  // Stop audio on unmount
  React.useEffect(() => {
    return () => mrJoNarrator.stop();
  }, []);

  const handleIdentitySubmit = (identity: StudentIdentity) => {
    const existing = loadStudentSession(identity, getStorage());
    if (existing) {
      setPendingIdentity(identity);
      setPendingSession(existing);
      return;
    }
    const fresh = createFreshSession(identity);
    saveStudentSession(fresh, getStorage());
    setSession(fresh);
    setPendingSession(null);
    setScreen('intro');
  };

  const handleResumeSaved = () => {
    if (!pendingSession) return;
    setSession(pendingSession);
    setPendingSession(null);
    if (pendingSession.status === 'submitted') {
      setScreen('result');
    } else {
      setScreen('exam');
    }
  };

  const handleStartFreshSaved = () => {
    const targetIdentity = pendingSession?.student ?? pendingIdentity;
    if (!targetIdentity) return;
    if (pendingSession) {
      resetStudentSession(pendingSession.sessionKey, getStorage());
    }
    const fresh = createFreshSession(targetIdentity);
    saveStudentSession(fresh, getStorage());
    setSession(fresh);
    setPendingSession(null);
    setScreen('intro');
  };

  const handleStartExamFromIntro = () => {
    if (!session) return;
    const now = Date.now();
    const updated: ExamSession = {
      ...session,
      lastTickAt: now,
    };
    saveStudentSession(updated, getStorage());
    setSession(updated);
    setScreen('exam');
  };

  const handleSelectAnswer = (questionId: number, option: OptionLetter) => {
    setSession((prev) => {
      if (!prev || prev.status === 'submitted') return prev;
      const updated = updateAnswerInSession(prev, questionId, option, Date.now());
      saveStudentSession(updated, getStorage());
      return updated;
    });
  };

  const handleNavigateQuestion = (num: number) => {
    const clamped = Math.min(TOTAL_QUESTIONS, Math.max(1, num));
    mrJoNarrator.stop();
    setSession((prev) => {
      if (!prev) return prev;
      const updated: ExamSession = {
        ...prev,
        currentQuestionNumber: clamped,
      };
      saveStudentSession(updated, getStorage());
      return updated;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitExam = () => {
    mrJoNarrator.stop();
    setSession((prev) => {
      if (!prev) return prev;
      const submitted = submitExamSession(prev, ALL_QUESTIONS, Date.now());
      saveStudentSession(submitted, getStorage());
      return submitted;
    });
    setScreen('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetProgress = () => {
    mrJoNarrator.stop();
    if (!session) return;
    const student = session.student;
    resetStudentSession(session.sessionKey, getStorage());
    const fresh = createFreshSession(student);
    saveStudentSession(fresh, getStorage());
    setSession(fresh);
    setScreen('intro');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeStudent = () => {
    mrJoNarrator.stop();
    setPendingSession(null);
    setPendingIdentity(null);
    setSession(null);
    setScreen('login');
  };

  if (screen === 'login' || !session) {
    return (
      <LoginView
        initialName={pendingIdentity?.fullName ?? ''}
        initialClass={pendingIdentity?.className ?? ''}
        pendingExistingSession={pendingSession}
        onSubmitIdentity={handleIdentitySubmit}
        onResumeSaved={handleResumeSaved}
        onStartFreshSaved={handleStartFreshSaved}
        onCancelPending={() => {
          setPendingSession(null);
          setPendingIdentity(null);
        }}
      />
    );
  }

  if (screen === 'intro') {
    return (
      <IntroView
        student={session.student}
        onStartExam={handleStartExamFromIntro}
        onChangeStudent={handleChangeStudent}
      />
    );
  }

  const currentIndex = Math.min(
    ALL_QUESTIONS.length - 1,
    Math.max(0, session.currentQuestionNumber - 1)
  );
  const currentQuestion = ALL_QUESTIONS[currentIndex];

  if (screen === 'exam') {
    return (
      <ExamView
        student={session.student}
        question={currentQuestion}
        answers={session.answers}
        remainingSeconds={session.remainingSeconds}
        onSelectAnswer={handleSelectAnswer}
        onSelectQuestion={handleNavigateQuestion}
        onPrev={() => handleNavigateQuestion(session.currentQuestionNumber - 1)}
        onNext={() => handleNavigateQuestion(session.currentQuestionNumber + 1)}
        onSubmitExam={handleSubmitExam}
        onResetProgress={handleResetProgress}
      />
    );
  }

  if (screen === 'result' && session.scoreSummary) {
    return (
      <ResultView
        student={session.student}
        summary={session.scoreSummary}
        answers={session.answers}
        onOpenReview={(num = 1) => {
          mrJoNarrator.stop();
          setSession((prev) =>
            prev ? { ...prev, currentQuestionNumber: num } : prev
          );
          setScreen('review');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onStartNewSession={handleResetProgress}
        onChangeStudent={handleChangeStudent}
      />
    );
  }

  return (
    <ReviewView
      student={session.student}
      question={currentQuestion}
      answers={session.answers}
      remainingSeconds={session.remainingSeconds}
      onSelectQuestion={handleNavigateQuestion}
      onPrev={() => handleNavigateQuestion(session.currentQuestionNumber - 1)}
      onNext={() => handleNavigateQuestion(session.currentQuestionNumber + 1)}
      onBackToResult={() => {
        mrJoNarrator.stop();
        setScreen('result');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
      onResetProgress={handleResetProgress}
    />
  );
}
