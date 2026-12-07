import { BookOpen, CheckCircle2, ChevronDown, HelpCircle, XCircle } from 'lucide-react';
import React from 'react';
import { TOTAL_QUESTIONS } from '../data/questions';
import type { OptionLetter, QuestionItem, StudentIdentity } from '../types/exam';
import {
  buildExplanationNarrationScript,
  buildQuestionNarrationScript,
} from '../utils/mathSpeech';
import { mrJoNarrator } from '../utils/narrator';
import { MathDiagram } from './MathDiagram';
import { MathFormula, MathText } from './MathText';
import { NarratorControls } from './NarratorControls';
import { TopConfirmModal } from './TopConfirmModal';
import { TopControlPanel } from './TopControlPanel';

interface ReviewViewProps {
  student: StudentIdentity;
  question: QuestionItem;
  answers: Partial<Record<number, OptionLetter>>;
  remainingSeconds: number;
  onSelectQuestion: (num: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onBackToResult: () => void;
  onResetProgress: () => void;
}

const OPTION_LETTERS: OptionLetter[] = ['A', 'B', 'C', 'D', 'E'];

export const ReviewView: React.FC<ReviewViewProps> = ({
  student,
  question,
  answers,
  remainingSeconds,
  onSelectQuestion,
  onPrev,
  onNext,
  onBackToResult,
  onResetProgress,
}) => {
  const [openExplanations, setOpenExplanations] = React.useState<Record<number, boolean>>({});
  const [confirmResetOpen, setConfirmResetOpen] = React.useState(false);

  const studentChoice = answers[question.id];
  const isCorrect = studentChoice === question.correctOption;
  const isUnanswered = !studentChoice;
  const isExplanationOpen = Boolean(openExplanations[question.id]);

  const questionScript = React.useMemo(
    () => buildQuestionNarrationScript(question),
    [question]
  );
  const explanationScript = React.useMemo(
    () => buildExplanationNarrationScript(question),
    [question]
  );

  const toggleExplanation = () => {
    const nextState = !isExplanationOpen;
    if (!nextState) {
      mrJoNarrator.stop();
    }
    setOpenExplanations((prev) => ({
      ...prev,
      [question.id]: nextState,
    }));
  };

  return (
    <div className="min-h-screen bg-[#FFF8FA]">
      <TopControlPanel
        mode="review"
        student={student}
        currentQuestionNumber={question.id}
        answers={answers}
        remainingSeconds={remainingSeconds}
        onSelectQuestion={onSelectQuestion}
        onPrev={onPrev}
        onNext={onNext}
        onBackToResult={onBackToResult}
        onOpenResetConfirm={() => setConfirmResetOpen(true)}
      />

      <main className="mx-auto max-w-3xl px-3 py-5 sm:px-6 sm:py-8 space-y-5">
        <article
          aria-label={`Review soal nomor ${question.id}`}
          className="rounded-2xl border border-rose-200 bg-white p-4 sm:p-7 shadow-[0_6px_24px_rgba(190,24,93,0.04)] space-y-5"
        >
          {/* Header with Answer Status */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rose-100 pb-3.5 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-[#59434D]">
              <span className="font-bold text-rose-800 font-mono-tabular">
                Soal {question.id} / {TOTAL_QUESTIONS}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#1F1218]">{question.topic}</span>
            </div>

            {isUnanswered ? (
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                <HelpCircle className="h-4 w-4 text-slate-500" aria-hidden="true" />
                <span>Tidak Dijawab · Kunci: {question.correctOption}</span>
              </span>
            ) : isCorrect ? (
              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-800">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>Benar · Jawaban Anda: {studentChoice}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 font-semibold text-rose-800">
                <XCircle className="h-4 w-4 text-rose-600" aria-hidden="true" />
                <span>
                  Salah · Anda: {studentChoice} · Kunci: {question.correctOption}
                </span>
              </span>
            )}
          </div>

          <NarratorControls
            targetId={`review-q-${question.id}`}
            script={questionScript}
            mode="question"
          />

          {question.stimulus && (
            <div className="text-sm sm:text-[15px] leading-relaxed text-[#2F1D25]">
              <MathText text={question.stimulus} />
            </div>
          )}

          {question.diagram && <MathDiagram spec={question.diagram} />}

          <div className="border-t border-rose-100 pt-4 text-[15px] sm:text-base font-medium leading-relaxed text-[#1F1218]">
            <MathText text={question.prompt} />
          </div>

          {/* Options Review (Read-only) */}
          <div className="space-y-2.5">
            {OPTION_LETTERS.map((letter) => {
              const isOptionCorrect = letter === question.correctOption;
              const isOptionStudent = letter === studentChoice;

              let cardClass = 'border-rose-200/70 bg-white text-[#2F1D25]';
              let badgeClass = 'border-rose-200 bg-rose-50/70 text-rose-900';

              if (isOptionCorrect) {
                cardClass = 'border-emerald-400 bg-emerald-50/70 text-[#1F1218]';
                badgeClass = 'border-emerald-700 bg-emerald-700 text-white';
              } else if (isOptionStudent && !isOptionCorrect) {
                cardClass = 'border-rose-400 bg-rose-50 text-[#1F1218]';
                badgeClass = 'border-rose-700 bg-rose-700 text-white';
              }

              return (
                <div
                  key={letter}
                  className={`flex items-start gap-3.5 rounded-xl border p-3.5 sm:p-4 ${cardClass}`}
                >
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold font-mono-tabular ${badgeClass}`}
                  >
                    {letter}
                  </span>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="text-sm sm:text-[15px] leading-relaxed">
                      <MathText text={question.options[letter]} />
                    </div>
                    {(isOptionCorrect || isOptionStudent) && (
                      <p className="text-[11px] font-semibold">
                        {isOptionCorrect && isOptionStudent
                          ? 'Kunci Jawaban · Pilihan Anda (Benar)'
                          : isOptionCorrect
                          ? 'Kunci Jawaban Benar'
                          : 'Pilihan Anda (Kurang Tepat)'}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Individual Accordion Trigger */}
          <div className="border-t border-rose-100 pt-4">
            <button
              type="button"
              aria-expanded={isExplanationOpen}
              onClick={toggleExplanation}
              className="flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border border-rose-300 bg-rose-50/80 px-4 py-3 text-left text-xs sm:text-sm font-bold text-rose-900 transition-colors hover:bg-rose-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
            >
              <span className="inline-flex items-center gap-2">
                <BookOpen className="h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
                <span>
                  {isExplanationOpen ? 'TUTUP PEMBAHASAN' : 'BUKA PEMBAHASAN'} — SOAL NO.{' '}
                  {question.id}
                </span>
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-rose-700 transition-transform ${
                  isExplanationOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {isExplanationOpen && (
              <section
                aria-label={`Pembahasan dan Landasan Teori Soal ${question.id}`}
                className="mt-4 space-y-5 rounded-xl border border-rose-200 bg-[#FFFDFD] p-4 sm:p-6"
              >
                <div className="border-b border-rose-100 pb-3">
                  <h2 className="text-sm sm:text-base font-bold text-[#1F1218]">
                    PEMBAHASAN DAN LANDASAN TEORI
                  </h2>
                  <p className="mt-0.5 text-xs text-[#6E525D]">
                    Indikator Kisi-Kisi: {question.indicator}
                  </p>
                </div>

                <NarratorControls
                  targetId={`review-exp-${question.id}`}
                  script={explanationScript}
                  mode="explanation"
                />

                {/* 1. Konsep */}
                <div className="space-y-1">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-rose-800">
                    1. Konsep yang Digunakan
                  </h3>
                  <p className="text-sm leading-relaxed text-[#2F1D25]">
                    <MathText text={question.explanation.konsep} />
                  </p>
                </div>

                {/* 2. Landasan Teori */}
                <div className="space-y-1">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-rose-800">
                    2. Landasan Teori
                  </h3>
                  <p className="text-sm leading-relaxed text-[#2F1D25]">
                    <MathText text={question.explanation.landasanTeori} />
                  </p>
                </div>

                {/* 3. Rumus Penting */}
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-rose-800">
                    3. Rumus Penting
                  </h3>
                  <div className="rounded-xl border border-rose-200/80 bg-white px-4 py-2.5 divide-y divide-rose-100">
                    {question.explanation.rumusPenting.map((formula, idx) => (
                      <MathFormula key={idx} formula={formula} />
                    ))}
                  </div>
                </div>

                {/* 4. Penyelesaian Sistematis */}
                <div className="space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-rose-800">
                    4. Penyelesaian Sistematis
                  </h3>
                  <div className="space-y-3">
                    {question.explanation.langkah.map((step, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-rose-100 bg-white p-3.5 sm:p-4"
                      >
                        <p className="text-xs sm:text-sm font-bold text-[#1F1218]">
                          <MathText text={step.judul} />
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#2F1D25]">
                          <MathText text={step.isi} />
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 5. Pemeriksaan Hasil */}
                <div className="space-y-1">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-rose-800">
                    5. Pemeriksaan Hasil
                  </h3>
                  <p className="text-sm leading-relaxed text-[#2F1D25]">
                    <MathText text={question.explanation.pemeriksaan} />
                  </p>
                </div>

                {/* 6. Kesimpulan */}
                <div className="space-y-1">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-rose-800">
                    6. Kesimpulan
                  </h3>
                  <p className="text-sm font-semibold leading-relaxed text-[#1F1218]">
                    <MathText text={question.explanation.kesimpulan} />
                  </p>
                </div>

                {/* INGAT RUMUS! */}
                <div className="rounded-xl border border-rose-300 bg-rose-50/80 p-4 sm:p-5">
                  <p className="text-xs font-bold tracking-wide text-rose-900">INGAT RUMUS!</p>
                  <MathFormula
                    formula={question.explanation.ingatRumus.formula}
                    className="mt-1"
                  />
                  <p className="mt-1.5 text-xs sm:text-sm text-[#4A2E38]">
                    <MathText text={question.explanation.ingatRumus.catatan} />
                  </p>
                </div>
              </section>
            )}
          </div>
        </article>
      </main>

      {/* Mandatory >= 300px Empty Safe Zone */}
      <div
        data-testid="bottom-safe-zone"
        aria-hidden="true"
        className="h-[340px] w-full pointer-events-none select-none"
      />

      <TopConfirmModal
        open={confirmResetOpen}
        title="Konfirmasi Reset Progres"
        message="Apakah Anda yakin ingin menghapus hasil dan memulai sesi baru untuk siswa ini? Progres siswa lain tidak akan terhapus."
        cancelLabel="BATAL"
        confirmLabel="YA, HAPUS PROGRES"
        onCancel={() => setConfirmResetOpen(false)}
        onConfirm={() => {
          setConfirmResetOpen(false);
          onResetProgress();
        }}
      />
    </div>
  );
};
