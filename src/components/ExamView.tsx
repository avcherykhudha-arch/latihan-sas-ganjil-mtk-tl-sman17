import React from 'react';
import { TOTAL_QUESTIONS } from '../data/questions';
import type { OptionLetter, QuestionItem, StudentIdentity } from '../types/exam';
import { buildQuestionNarrationScript } from '../utils/mathSpeech';
import { MathDiagram } from './MathDiagram';
import { MathText } from './MathText';
import { NarratorControls } from './NarratorControls';
import { TopConfirmModal } from './TopConfirmModal';
import { TopControlPanel } from './TopControlPanel';

interface ExamViewProps {
  student: StudentIdentity;
  question: QuestionItem;
  answers: Partial<Record<number, OptionLetter>>;
  remainingSeconds: number;
  onSelectAnswer: (questionId: number, option: OptionLetter) => void;
  onSelectQuestion: (num: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onSubmitExam: () => void;
  onResetProgress: () => void;
}

const OPTION_LETTERS: OptionLetter[] = ['A', 'B', 'C', 'D', 'E'];

export const ExamView: React.FC<ExamViewProps> = ({
  student,
  question,
  answers,
  remainingSeconds,
  onSelectAnswer,
  onSelectQuestion,
  onPrev,
  onNext,
  onSubmitExam,
  onResetProgress,
}) => {
  const [confirmSubmitOpen, setConfirmSubmitOpen] = React.useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = React.useState(false);

  const selectedOption = answers[question.id];
  const questionScript = React.useMemo(
    () => buildQuestionNarrationScript(question),
    [question]
  );

  return (
    <div className="min-h-screen bg-[#FFF8FA]">
      <TopControlPanel
        mode="exam"
        student={student}
        currentQuestionNumber={question.id}
        answers={answers}
        remainingSeconds={remainingSeconds}
        onSelectQuestion={onSelectQuestion}
        onPrev={onPrev}
        onNext={onNext}
        onOpenSubmitConfirm={() => setConfirmSubmitOpen(true)}
        onOpenResetConfirm={() => setConfirmResetOpen(true)}
      />

      <main className="mx-auto max-w-3xl px-3 py-5 sm:px-6 sm:py-8">
        <article
          aria-label={`Soal nomor ${question.id}`}
          className="rounded-2xl border border-rose-200 bg-white p-4 sm:p-7 shadow-[0_6px_24px_rgba(190,24,93,0.04)] space-y-5"
        >
          {/* Clean Unboxed Header Metadata */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rose-100 pb-3.5 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-[#59434D]">
              <span className="font-bold text-rose-800 font-mono-tabular">
                Soal {question.id} / {TOTAL_QUESTIONS}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#1F1218]">{question.topic}</span>
            </div>
            <span className="text-[11px] text-[#6E525D]">
              {selectedOption ? `Tersimpan: Pilihan ${selectedOption}` : 'Belum dijawab'}
            </span>
          </div>

          {/* MR JO Voice Narrator */}
          <NarratorControls
            targetId={`exam-q-${question.id}`}
            script={questionScript}
            mode="question"
          />

          {/* Stimulus Text */}
          {question.stimulus && (
            <div className="text-sm sm:text-[15px] leading-relaxed text-[#2F1D25]">
              <MathText text={question.stimulus} />
            </div>
          )}

          {/* Mathematical Visual Stimulus (SVG) */}
          {question.diagram && <MathDiagram spec={question.diagram} />}

          {/* Question Prompt */}
          <div className="border-t border-rose-100 pt-4 text-[15px] sm:text-base font-medium leading-relaxed text-[#1F1218]">
            <MathText text={question.prompt} />
          </div>

          {/* Options A–E */}
          <div role="radiogroup" aria-label={`Pilihan jawaban soal ${question.id}`} className="space-y-2.5 pt-1">
            {OPTION_LETTERS.map((letter) => {
              const isSelected = selectedOption === letter;
              return (
                <button
                  key={letter}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectAnswer(question.id, letter)}
                  className={`flex min-h-[54px] w-full items-start gap-3.5 rounded-xl border p-3.5 sm:p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700 ${
                    isSelected
                      ? 'border-rose-700 bg-rose-50/90 text-[#1F1218]'
                      : 'border-rose-200/80 bg-white text-[#2F1D25] hover:border-rose-300 hover:bg-rose-50/40'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold font-mono-tabular transition-colors ${
                      isSelected
                        ? 'border-rose-800 bg-rose-700 text-white'
                        : 'border-rose-200 bg-rose-50/70 text-rose-900'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="min-w-0 flex-1 text-sm sm:text-[15px] leading-relaxed">
                    <MathText text={question.options[letter]} />
                  </span>
                </button>
              );
            })}
          </div>
        </article>
      </main>

      {/* Mandatory >= 300px Empty Safe Zone at Bottom (zero buttons, links, text, or interactive elements) */}
      <div
        data-testid="bottom-safe-zone"
        aria-hidden="true"
        className="h-[340px] w-full pointer-events-none select-none"
      />

      {/* Top-Anchored Submit Confirmation */}
      <TopConfirmModal
        open={confirmSubmitOpen}
        title="Konfirmasi Pengumpulan Jawaban"
        message="Apakah Anda yakin ingin mengumpulkan jawaban sekarang? Jawaban yang sudah dikumpulkan tidak dapat diubah kembali."
        cancelLabel="BATAL"
        confirmLabel="YA, KUMPULKAN"
        onCancel={() => setConfirmSubmitOpen(false)}
        onConfirm={() => {
          setConfirmSubmitOpen(false);
          onSubmitExam();
        }}
      />

      {/* Top-Anchored Reset Confirmation */}
      <TopConfirmModal
        open={confirmResetOpen}
        title="Konfirmasi Reset Progres"
        message="Apakah Anda yakin ingin menghapus seluruh jawaban dan mengulang waktu pengerjaan untuk sesi siswa ini? Progres siswa lain tidak akan terhapus."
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
