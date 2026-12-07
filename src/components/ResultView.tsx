import { BookOpenCheck, RotateCcw, UserCheck } from 'lucide-react';
import React from 'react';
import { ALL_QUESTIONS, TOPIC_DISTRIBUTION } from '../data/questions';
import type { OptionLetter, ScoreSummary, StudentIdentity } from '../types/exam';

interface ResultViewProps {
  student: StudentIdentity;
  summary: ScoreSummary;
  answers: Partial<Record<number, OptionLetter>>;
  onOpenReview: (questionNumber?: number) => void;
  onStartNewSession: () => void;
  onChangeStudent: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({
  student,
  summary,
  answers,
  onOpenReview,
  onStartNewSession,
  onChangeStudent,
}) => {
  const topicStats = React.useMemo(() => {
    return TOPIC_DISTRIBUTION.map((item) => {
      const subset = ALL_QUESTIONS.filter((q) => q.topic === item.topic);
      const correct = subset.filter((q) => answers[q.id] === q.correctOption).length;
      return {
        topic: item.topic,
        total: subset.length,
        correct,
      };
    });
  }, [answers]);

  return (
    <div className="min-h-screen bg-[#FFF8FA]">
      {/* Top Action Header */}
      <header className="sticky top-0 z-40 border-b border-rose-200/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2.5 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-[#1F1218]">{student.fullName}</p>
            <p className="truncate text-xs text-[#6E525D]">Kelas {student.className} · Hasil Evaluasi</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenReview(1)}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-rose-700 px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-rose-800 whitespace-nowrap"
            >
              <BookOpenCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>BUKA PEMBAHASAN</span>
            </button>

            <button
              type="button"
              onClick={onStartNewSession}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3.5 py-2 text-xs font-semibold text-rose-900 transition-colors hover:bg-rose-50 whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Ulangi Latihan</span>
            </button>

            <button
              type="button"
              onClick={onChangeStudent}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3.5 py-2 text-xs font-medium text-[#59434D] transition-colors hover:bg-rose-50 whitespace-nowrap"
            >
              <UserCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Ganti Siswa</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
        {/* Main Score Summary Card */}
        <section className="rounded-2xl border border-rose-200 bg-white p-5 sm:p-8 shadow-[0_8px_28px_rgba(190,24,93,0.05)]">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold tracking-wide text-rose-700">
                HASIL LATIHAN SAS GANJIL · SMAN 17 BATAM
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1F1218]">
                {student.fullName}
              </h1>
              <p className="text-sm text-[#59434D]">
                Kelas <strong className="text-[#1F1218]">{student.className}</strong> · Matematika
                Tingkat Lanjut XII
              </p>
            </div>

            <div className="rounded-2xl border border-rose-200 bg-rose-50/70 px-6 py-4 text-center sm:min-w-[180px]">
              <p className="text-xs font-semibold text-rose-800">Nilai Akhir</p>
              <p
                data-testid="final-score"
                className="mt-1 text-4xl sm:text-5xl font-bold text-rose-800 font-mono-tabular"
              >
                {summary.score}
              </p>
              <p className="mt-1 text-xs text-[#59434D] font-mono-tabular">
                Ketepatan: {summary.accuracyPercent}%
              </p>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-rose-100 pt-6">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5">
              <dt className="text-xs font-medium text-emerald-900">Jawaban Benar</dt>
              <dd className="mt-1 text-2xl font-bold text-emerald-800 font-mono-tabular">
                {summary.correctCount}
              </dd>
            </div>
            <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3.5">
              <dt className="text-xs font-medium text-rose-900">Jawaban Salah</dt>
              <dd className="mt-1 text-2xl font-bold text-rose-800 font-mono-tabular">
                {summary.wrongCount}
              </dd>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <dt className="text-xs font-medium text-slate-700">Tidak Dijawab</dt>
              <dd className="mt-1 text-2xl font-bold text-slate-800 font-mono-tabular">
                {summary.unansweredCount}
              </dd>
            </div>
            <div className="rounded-xl border border-rose-200/80 bg-[#FFFBFD] p-3.5">
              <dt className="text-xs font-medium text-[#59434D]">Total Soal</dt>
              <dd className="mt-1 text-2xl font-bold text-[#1F1218] font-mono-tabular">
                {summary.totalQuestions}
              </dd>
            </div>
          </dl>
        </section>

        {/* Per-Topic Breakdown */}
        <section className="rounded-2xl border border-rose-200 bg-white p-5 sm:p-7">
          <h2 className="text-base sm:text-lg font-bold text-[#1F1218]">
            Capaian per Materi Kisi-Kisi
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#59434D]">
            Tinjau pembahasan tiap nomor soal secara individual melalui tombol Buka Pembahasan di
            bagian atas halaman.
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {topicStats.map((t) => {
              const pct = Math.round((t.correct / t.total) * 100);
              return (
                <div
                  key={t.topic}
                  className="rounded-xl border border-rose-200/80 bg-[#FFFBFD] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#1F1218]">{t.topic}</h3>
                    <span className="text-xs font-bold text-rose-800 font-mono-tabular">
                      {t.correct}/{t.total} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-rose-100">
                    <div
                      className="h-full rounded-full bg-rose-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Mandatory >= 300px Empty Safe Zone */}
      <div aria-hidden="true" className="h-[340px] w-full pointer-events-none select-none" />
    </div>
  );
};
