import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_QUESTIONS } from '../data/questions';
import {
  buildSessionKey,
  calculateScoreSummary,
  computeAdjustedRemainingSeconds,
  createFreshSession,
  formatTimer,
  loadStudentSession,
  resetStudentSession,
  saveStudentSession,
  submitExamSession,
  updateAnswerInSession,
  validateStudentIdentity,
  type StorageLike,
} from './examLogic';

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => map.set(k, v),
    removeItem: (k) => {
      map.delete(k);
    },
  };
}

test('validateStudentIdentity rejects empty fields and accepts valid ones', () => {
  assert.equal(validateStudentIdentity({ fullName: '', className: 'XII F1' }).valid, false);
  assert.equal(validateStudentIdentity({ fullName: 'Alya Putri', className: '' }).valid, false);
  assert.equal(validateStudentIdentity({ fullName: 'Alya Putri', className: 'XII F1' }).valid, true);
});

test('session storage isolates different students and reset only deletes active student', () => {
  const storage = createMemoryStorage();
  const s1 = createFreshSession({ fullName: 'Alya Putri', className: 'XII F1' }, 1000);
  const s2 = createFreshSession({ fullName: 'Bima Pratama', className: 'XII F2' }, 1000);

  assert.notEqual(buildSessionKey(s1.student), buildSessionKey(s2.student));

  const s1Updated = updateAnswerInSession(s1, 1, 'A', 2000);
  const s2Updated = updateAnswerInSession(s2, 1, 'C', 2000);

  saveStudentSession(s1Updated, storage);
  saveStudentSession(s2Updated, storage);

  // Reset student 1
  resetStudentSession(s1Updated.sessionKey, storage);

  assert.equal(loadStudentSession(s1.student, storage, 3000), null);
  const s2Loaded = loadStudentSession(s2.student, storage, 3000);
  assert.ok(s2Loaded);
  assert.equal(s2Loaded.answers[1], 'C');
});

test('timer adjusts accurately across page reloads and stops changing after submit', () => {
  const s = createFreshSession({ fullName: 'Raka Wijaya', className: 'XII F3' }, 10_000);
  assert.equal(s.remainingSeconds, 5400);

  const storage = createMemoryStorage();
  saveStudentSession(s, storage);

  // Simulate reload 125 seconds later
  const restored = loadStudentSession(s.student, storage, 10_000 + 125_000);
  assert.ok(restored);
  assert.equal(restored.remainingSeconds, 5275);
  assert.equal(formatTimer(5275), '87:55');

  // After submission, answers and remaining time are locked
  const submitted = submitExamSession(restored, ALL_QUESTIONS, 140_000);
  assert.equal(submitted.status, 'submitted');
  const attemptedEdit = updateAnswerInSession(submitted, 1, 'B', 150_000);
  assert.equal(attemptedEdit.answers[1], undefined);
  assert.equal(computeAdjustedRemainingSeconds(submitted, 500_000), 5275);
});

test('scoring formula matches (correct / 40) * 100 exactly', () => {
  const answers: Record<number, 'A' | 'B' | 'C' | 'D' | 'E'> = {};
  // Answer first 30 correctly, 5 wrongly, leave 5 blank
  for (let i = 0; i < 30; i++) {
    answers[ALL_QUESTIONS[i].id] = ALL_QUESTIONS[i].correctOption;
  }
  for (let i = 30; i < 35; i++) {
    const wrong = ALL_QUESTIONS[i].correctOption === 'A' ? 'B' : 'A';
    answers[ALL_QUESTIONS[i].id] = wrong;
  }

  const summary = calculateScoreSummary(ALL_QUESTIONS, answers);
  assert.equal(summary.correctCount, 30);
  assert.equal(summary.wrongCount, 5);
  assert.equal(summary.unansweredCount, 5);
  assert.equal(summary.score, 75);
  assert.equal(summary.accuracyPercent, 75);
});
