import { Pause, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import React from 'react';
import { mrJoNarrator, type NarratorStatus } from '../utils/narrator';

interface NarratorControlsProps {
  targetId: string;
  script: string;
  mode: 'question' | 'explanation';
}

export const NarratorControls: React.FC<NarratorControlsProps> = ({
  targetId,
  script,
  mode,
}) => {
  const [snap, setSnap] = React.useState<{
    status: NarratorStatus;
    activeTargetId: string | null;
    voiceLabel: string;
    isSupported: boolean;
  }>(() => mrJoNarrator.getState());

  React.useEffect(() => {
    return mrJoNarrator.subscribe(() => {
      setSnap(mrJoNarrator.getState());
    });
  }, []);

  const isThisTarget = snap.activeTargetId === targetId;
  const isPlaying = isThisTarget && snap.status === 'playing';
  const isPaused = isThisTarget && snap.status === 'paused';

  const primaryLabel =
    mode === 'question' ? 'DENGARKAN SOAL' : 'DENGARKAN PEMBAHASAN MR JO';

  return (
    <div className="rounded-xl border border-rose-200/80 bg-rose-50/50 px-3.5 py-2.5 sm:px-4 sm:py-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-rose-900">
          <Volume2 className="h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
          <span>NARATOR BIMBINGAN MR JO</span>
        </div>
        {snap.isSupported && (
          <span className="text-[11px] text-[#6E525D] truncate max-w-full sm:max-w-[260px]">
            {snap.voiceLabel}
          </span>
        )}
      </div>

      {!snap.isSupported ? (
        <p className="mt-1.5 text-xs text-[#6E525D]">
          Peramban pada perangkat ini tidak mendukung Web Speech API untuk narator suara.
        </p>
      ) : (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {!isPlaying && !isPaused && (
            <button
              type="button"
              onClick={() => mrJoNarrator.play(targetId, script)}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-rose-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
            >
              <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{primaryLabel}</span>
            </button>
          )}

          {isPlaying && (
            <button
              type="button"
              onClick={() => mrJoNarrator.pause()}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-rose-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
            >
              <Pause className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>PAUSE</span>
            </button>
          )}

          {isPaused && (
            <button
              type="button"
              onClick={() => mrJoNarrator.resume()}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-rose-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
            >
              <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>LANJUTKAN</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => mrJoNarrator.repeat(targetId, script)}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-rose-300 bg-white px-3.5 py-2 text-xs font-semibold text-rose-900 transition-colors hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>ULANGI</span>
          </button>

          {(isPlaying || isPaused) && (
            <button
              type="button"
              onClick={() => mrJoNarrator.stop()}
              aria-label="Hentikan narasi"
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3 py-2 text-xs font-medium text-[#59434D] transition-colors hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
            >
              <Square className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>STOP</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
