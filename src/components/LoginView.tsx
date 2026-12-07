import { ArrowRight, BookOpen, RotateCcw } from 'lucide-react';
import React from 'react';
import type { ExamSession, StudentIdentity } from '../types/exam';
import { countAnswered, formatTimer, validateStudentIdentity } from '../utils/examLogic';

interface LoginViewProps {
  initialName?: string;
  initialClass?: string;
  pendingExistingSession: ExamSession | null;
  onSubmitIdentity: (identity: StudentIdentity) => void;
  onResumeSaved: () => void;
  onStartFreshSaved: () => void;
  onCancelPending: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({
  initialName = '',
  initialClass = '',
  pendingExistingSession,
  onSubmitIdentity,
  onResumeSaved,
  onStartFreshSaved,
  onCancelPending,
}) => {
  const [fullName, setFullName] = React.useState(initialName);
  const [className, setClassName] = React.useState(initialClass);
  const [errors, setErrors] = React.useState<{ fullName?: string; className?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateStudentIdentity({ fullName, className });
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }
    setErrors({});
    onSubmitIdentity({ fullName, className });
  };

  return (
    <main className="min-h-screen bg-[#FFF8FA] px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-5xl grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left: Academic Identity Hero */}
        <section className="lg:col-span-7 space-y-5">
          {/* Optional empty school logo slot (can be populated if school logo is added) */}
          <div
            id="school-logo-slot"
            aria-label="Area logo sekolah opsional"
            className="empty:hidden"
          />

          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wide text-rose-700">
              SMA NEGERI 17 BATAM · TAHUN PELAJARAN 2026–2027
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-bold leading-tight text-[#1F1218] text-balance">
              Latihan Sumatif Akhir Semester Ganjil
            </h1>
            <p className="text-base sm:text-lg font-semibold text-rose-800">
              Matematika Tingkat Lanjut · Kelas XII
            </p>
          </div>

          <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#59434D]">
            Media evaluasi mandiri berbasis kisi-kisi resmi untuk melatih ketepatan konsep,
            penalaran matematis tingkat lanjut, analisis grafik koordinat, serta pembahasan
            sistematis standar buku teks dengan bimbingan suara Mr Jo.
          </p>

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="rounded-xl border border-rose-200/80 bg-white p-3.5">
              <dt className="text-xs text-[#6E525D]">Jumlah Soal</dt>
              <dd className="mt-1 text-lg font-bold text-[#1F1218] font-mono-tabular">40</dd>
            </div>
            <div className="rounded-xl border border-rose-200/80 bg-white p-3.5">
              <dt className="text-xs text-[#6E525D]">Bentuk Soal</dt>
              <dd className="mt-1 text-lg font-bold text-[#1F1218]">PG A–E</dd>
            </div>
            <div className="rounded-xl border border-rose-200/80 bg-white p-3.5">
              <dt className="text-xs text-[#6E525D]">Alokasi Waktu</dt>
              <dd className="mt-1 text-lg font-bold text-[#1F1218] font-mono-tabular">90 Menit</dd>
            </div>
            <div className="rounded-xl border border-rose-200/80 bg-white p-3.5">
              <dt className="text-xs text-[#6E525D]">Cakupan</dt>
              <dd className="mt-1 text-lg font-bold text-[#1F1218]">4 Materi</dd>
            </div>
          </dl>
        </section>

        {/* Right: Student Login Card */}
        <section className="lg:col-span-5">
          <div className="rounded-2xl border border-rose-200 bg-white p-5 sm:p-7 shadow-[0_10px_30px_rgba(190,24,93,0.06)]">
            {!pendingExistingSession ? (
              <>
                <div className="flex items-center gap-2.5 text-rose-800">
                  <BookOpen className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h2 className="text-lg font-bold text-[#1F1218]">Identitas Siswa</h2>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-[#59434D]">
                  Masukkan nama lengkap dan kelas Anda. Progres latihan disimpan otomatis
                  berdasarkan identitas masing-masing siswa.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="student-fullname"
                      className="block text-xs font-semibold text-[#1F1218]"
                    >
                      Nama Lengkap Siswa
                    </label>
                    <input
                      id="student-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Contoh: Nadia Putri Maharani"
                      autoComplete="name"
                      className="mt-1.5 w-full min-h-[44px] rounded-xl border border-rose-200 bg-[#FFFDFD] px-3.5 py-2.5 text-sm text-[#1F1218] placeholder:text-[#9E828D] focus:border-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-200"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="student-class"
                      className="block text-xs font-semibold text-[#1F1218]"
                    >
                      Kelas
                    </label>
                    <input
                      id="student-class"
                      type="text"
                      value={className}
                      onChange={(e) => setClassName(e.target.value)}
                      placeholder="Contoh: XII F1"
                      className="mt-1.5 w-full min-h-[44px] rounded-xl border border-rose-200 bg-[#FFFDFD] px-3.5 py-2.5 text-sm text-[#1F1218] placeholder:text-[#9E828D] focus:border-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-200"
                    />
                    {errors.className && (
                      <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                        {errors.className}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="mt-2 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-rose-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
                  >
                    <span>MULAI LATIHAN</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </form>
              </>
            ) : (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-[#1F1218]">
                  Progres Tersimpan Ditemukan
                </h2>
                <p className="text-sm leading-relaxed text-[#59434D]">
                  Sesi atas nama{' '}
                  <strong className="text-[#1F1218]">
                    {pendingExistingSession.student.fullName}
                  </strong>{' '}
                  ({pendingExistingSession.student.className}) telah tersimpan.
                </p>

                <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3.5 text-xs text-[#59434D] space-y-1">
                  <p>
                    Status:{' '}
                    <strong className="text-[#1F1218]">
                      {pendingExistingSession.status === 'submitted'
                        ? 'Sudah Dikumpulkan'
                        : 'Sedang Berlangsung'}
                    </strong>
                  </p>
                  <p>
                    Terjawab:{' '}
                    <strong className="text-[#1F1218] font-mono-tabular">
                      {countAnswered(pendingExistingSession.answers)} / 40 soal
                    </strong>
                  </p>
                  {pendingExistingSession.status === 'in_progress' ? (
                    <p>
                      Sisa waktu:{' '}
                      <strong className="text-[#1F1218] font-mono-tabular">
                        {formatTimer(pendingExistingSession.remainingSeconds)}
                      </strong>
                    </p>
                  ) : (
                    pendingExistingSession.scoreSummary && (
                      <p>
                        Nilai akhir:{' '}
                        <strong className="text-rose-800 font-mono-tabular">
                          {pendingExistingSession.scoreSummary.score}
                        </strong>
                      </p>
                    )
                  )}
                </div>

                <div className="space-y-2.5 pt-1">
                  <button
                    type="button"
                    onClick={onResumeSaved}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-rose-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-800"
                  >
                    <span>
                      {pendingExistingSession.status === 'submitted'
                        ? 'LIHAT HASIL & PEMBAHASAN'
                        : 'LANJUTKAN PROGRES'}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={onStartFreshSaved}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-rose-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-rose-900 transition-colors hover:bg-rose-50"
                  >
                    <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>MULAI SESI BARU (HAPUS PROGRES LAMA)</span>
                  </button>

                  <button
                    type="button"
                    onClick={onCancelPending}
                    className="inline-flex min-h-[40px] w-full items-center justify-center rounded-xl px-4 py-2 text-xs font-medium text-[#6E525D] hover:text-[#1F1218]"
                  >
                    Ganti Identitas Siswa
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Bottom Safe Zone */}
      <div aria-hidden="true" className="h-[320px] w-full pointer-events-none select-none" />
    </main>
  );
};
