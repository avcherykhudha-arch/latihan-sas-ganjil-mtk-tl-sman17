import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Grid,
  RotateCcw,
  Send,
} from 'lucide-react';
import React from 'react';
import { ALL_QUESTIONS, TOTAL_QUESTIONS } from '../data/questions';
import type { OptionLetter, StudentIdentity } from '../types/exam';
import { countAnswered, formatTimer } from '../utils/examLogic';

interface TopControlPanelProps {
  mode: 'exam' | 'review';
  student: StudentIdentity;
  currentQuestionNumber: number;
  answers: Partial<Record<number, OptionLetter>>;
  remainingSeconds: number;
  onSelectQuestion: (num: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onOpenSubmitConfirm?: () => void;
  onOpenResetConfirm?: () => void;
  onBackToResult?: () => void;
}

export const TopControlPanel: React.FC<TopControlPanelProps> = ({
  mode,
  student,
  currentQuestionNumber,
  answers,
  remainingSeconds,
  onSelectQuestion,
  onPrev,
  onNext,
  onOpenSubmitConfirm,
  onOpenResetConfirm,
  onBackToResult,
}) => {
  const [gridOpen, setGridOpen] = React.useState(false);
  const answeredCount = countAnswered(answers);
  const isLowTime = mode === 'exam' && remainingSeconds <= 300;

  return (
    <header className="sticky top-0 z-40 border-b border-rose-200/90 bg-white/95 backdrop-blur-md shadow-[0_2px_10px_rgba(157,23,77,0.05)]">
      <div className="mx-auto max-w-5xl px-3 py-2 sm:px-6 sm:py-2.5">
        {/* Top Row: Identity, Timer, Primary Action */}
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs sm:text-sm font-semibold text-[#1F1218]">
              {student.fullName}
            </p>
            <p className="truncate text-[11px] sm:text-xs text-[#6E525D]">
              Kelas {student.className} · {answeredCount}/{TOTAL_QUESTIONS} dijawab
            </p>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {mode === 'exam' ? (
              <>
                <div
                  aria-label={`Sisa waktu ${formatTimer(remainingSeconds)}`}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-xs sm:text-sm font-semibold font-mono-tabular ${
                    isLowTime
                      ? 'border-red-300 bg-red-50 text-red-700'
                      : 'border-rose-200 bg-rose-50/70 text-rose-900'
                  }`}
                >
                  <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{formatTimer(remainingSeconds)}</span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setGridOpen(false);
                    onOpenSubmitConfirm?.();
                  }}
                  className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-rose-700 px-3 sm:px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-rose-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
                >
                  <Send className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>KUMPULKAN</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setGridOpen(false);
                  onBackToResult?.();
                }}
                className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-rose-700 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-rose-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
              >
                <span>LIHAT NILAI</span>
              </button>
            )}
          </div>
        </div>

        {/* Second Row: Prev / Question Picker / Next / Reset (always single-line even on 320px) */}
        <div className="mt-2 flex items-center justify-between gap-1.5 border-t border-rose-100 pt-2">
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => {
                setGridOpen(false);
                onPrev();
              }}
              disabled={currentQuestionNumber <= 1}
              aria-label="Soal sebelumnya"
              className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 sm:px-3.5 py-1.5 text-xs font-semibold text-[#1F1218] transition-colors hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Sebelumnya</span>
            </button>

            <button
              type="button"
              onClick={() => setGridOpen((v) => !v)}
              aria-expanded={gridOpen}
              aria-label="Pilih nomor soal"
              className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-rose-300 bg-rose-50/80 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-rose-900 transition-colors hover:bg-rose-100 whitespace-nowrap shrink-0"
            >
              <Grid className="h-3.5 w-3.5 shrink-0 text-rose-700" aria-hidden="true" />
              <span className="font-mono-tabular">
                No. {currentQuestionNumber} / {TOTAL_QUESTIONS}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 transition-transform ${gridOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => {
                setGridOpen(false);
                onNext();
              }}
              disabled={currentQuestionNumber >= TOTAL_QUESTIONS}
              aria-label="Soal berikutnya"
              className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 sm:px-3.5 py-1.5 text-xs font-semibold text-[#1F1218] transition-colors hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <span className="hidden sm:inline">Berikutnya</span>
              <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          {onOpenResetConfirm && (
            <button
              type="button"
              onClick={() => {
                setGridOpen(false);
                onOpenResetConfirm();
              }}
              aria-label="Reset progres"
              className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 sm:px-3 py-1.5 text-xs font-medium text-[#6E525D] transition-colors hover:bg-rose-50 hover:text-rose-800 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">RESET PROGRES</span>
              <span className="sm:hidden">Reset</span>
            </button>
          )}
        </div>

        {/* Top-Anchored Question Number Popover */}
        {gridOpen && (
          <div
            role="region"
            aria-label="Daftar nomor soal"
            className="mt-2.5 rounded-xl border border-rose-200 bg-white p-3 sm:p-4 shadow-lg"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#59434D]">
              <span className="font-semibold text-[#1F1218]">Pilih Nomor Soal</span>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-3 w-3 rounded bg-rose-700" aria-hidden="true" />
                  Sedang dibuka
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-3 w-3 rounded border border-rose-300 bg-rose-100" aria-hidden="true" />
                  Sudah dijawab
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-3 w-3 rounded border border-slate-300 bg-slate-100" aria-hidden="true" />
                  Belum dijawab
                </span>
              </div>
            </div>

            <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-8 md:grid-cols-10">
              {ALL_QUESTIONS.map((q) => {
                const isCurrent = q.id === currentQuestionNumber;
                const isAnswered = Boolean(answers[q.id]);

                let colorClass =
                  'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200';
                if (isCurrent) {
                  colorClass = 'border-rose-800 bg-rose-700 text-white';
                } else if (isAnswered) {
                  colorClass =
                    'border-rose-300 bg-rose-100 text-rose-900 hover:bg-rose-200';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      onSelectQuestion(q.id);
                      setGridOpen(false);
                    }}
                    aria-label={`Soal ${q.id}${isCurrent ? ', sedang dibuka' : isAnswered ? ', sudah dijawab' : ', belum dijawab'}`}
                    className={`min-h-[40px] rounded-lg border text-xs font-semibold font-mono-tabular transition-colors ${colorClass}`}
                  >
                    {q.id}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
