import { ArrowLeft, Play } from 'lucide-react';
import React from 'react';
import { TOPIC_DISTRIBUTION } from '../data/questions';
import type { StudentIdentity } from '../types/exam';

interface IntroViewProps {
  student: StudentIdentity;
  onStartExam: () => void;
  onChangeStudent: () => void;
}

export const IntroView: React.FC<IntroViewProps> = ({
  student,
  onStartExam,
  onChangeStudent,
}) => {
  return (
    <main className="min-h-screen bg-[#FFF8FA]">
      {/* Top Action Bar */}
      <header className="sticky top-0 z-40 border-b border-rose-200/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-[#1F1218]">{student.fullName}</p>
            <p className="truncate text-xs text-[#6E525D]">Kelas {student.className}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onChangeStudent}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#59434D] transition-colors hover:bg-rose-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ganti Siswa</span>
            </button>
            <button
              type="button"
              onClick={onStartExam}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-rose-700 px-5 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-rose-800"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>MULAI</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
        <section className="rounded-2xl border border-rose-200 bg-white p-5 sm:p-7">
          <p className="text-xs font-semibold tracking-wide text-rose-700">
            SMA NEGERI 17 BATAM · TAHUN PELAJARAN 2026–2027
          </p>
          <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#1F1218] text-balance">
            Petunjuk Pengerjaan SAS Matematika Tingkat Lanjut Kelas XII
          </h1>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-rose-100 pt-5">
            <div>
              <p className="text-xs text-[#6E525D]">Jumlah & Bentuk Soal</p>
              <p className="mt-0.5 text-sm font-bold text-[#1F1218]">
                40 Soal Pilihan Ganda (A–E)
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6E525D]">Alokasi Waktu</p>
              <p className="mt-0.5 text-sm font-bold text-[#1F1218] font-mono-tabular">
                90 Menit (5.400 Detik)
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6E525D]">Skala Penilaian</p>
              <p className="mt-0.5 text-sm font-bold text-[#1F1218]">
                0 – 100 (Bobot Setara)
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-rose-200 bg-white p-5 sm:p-7">
          <h2 className="text-base sm:text-lg font-bold text-[#1F1218]">
            Distribusi Materi Sesuai Kisi-Kisi Resmi
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-rose-200 text-xs text-[#6E525D]">
                  <th className="py-2.5 pr-4 font-semibold">Materi</th>
                  <th className="py-2.5 px-4 font-semibold">Nomor Soal</th>
                  <th className="py-2.5 pl-4 text-right font-semibold">Jumlah</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rose-100 text-[#1F1218]">
                {TOPIC_DISTRIBUTION.map((item) => (
                  <tr key={item.topic}>
                    <td className="py-3 pr-4 font-medium">{item.topic}</td>
                    <td className="py-3 px-4 text-[#59434D] font-mono-tabular">{item.range}</td>
                    <td className="py-3 pl-4 text-right font-semibold font-mono-tabular">
                      {item.count} soal
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-2xl border border-rose-200 bg-white p-5 sm:p-7">
          <h2 className="text-base sm:text-lg font-bold text-[#1F1218]">
            Aturan Pengerjaan & Navigasi
          </h2>
          <ol className="mt-3 list-decimal pl-5 space-y-2 text-sm leading-relaxed text-[#59434D]">
            <li>
              Seluruh tombol navigasi nomor soal, pengatur waktu, dan tombol{' '}
              <strong className="text-[#1F1218]">KUMPULKAN</strong> berada di panel atas layar.
            </li>
            <li>
              Setiap pilihan jawaban yang Anda klik langsung tersimpan otomatis pada perangkat.
            </li>
            <li>
              Gunakan fitur <strong className="text-[#1F1218]">Narator Bimbingan Mr Jo</strong>{' '}
              pada tiap kartu soal apabila Anda ingin mendengarkan soal dibacakan.
            </li>
            <li>
              Anda dapat berpindah soal secara bebas dan mengubah pilihan selama belum menekan
              tombol <strong className="text-[#1F1218]">KUMPULKAN</strong>.
            </li>
            <li>
              Jika waktu 90 menit habis, jawaban akan dikumpulkan secara otomatis dan terkunci.
              Pembahasan lengkap buku teks dibuka setelah pengumpulan.
            </li>
          </ol>

          <div className="mt-6">
            <button
              type="button"
              onClick={onStartExam}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-rose-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-rose-800"
            >
              <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>MULAI KERJAKAN SEKARANG</span>
            </button>
          </div>
        </section>
      </div>

      {/* Bottom Safe Zone */}
      <div aria-hidden="true" className="h-[340px] w-full pointer-events-none select-none" />
    </main>
  );
};
