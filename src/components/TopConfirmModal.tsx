import { AlertTriangle } from 'lucide-react';
import React from 'react';

interface TopConfirmModalProps {
  open: boolean;
  title: string;
  message: string;
  cancelLabel?: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export const TopConfirmModal: React.FC<TopConfirmModalProps> = ({
  open,
  title,
  message,
  cancelLabel = 'BATAL',
  confirmLabel,
  onCancel,
  onConfirm,
}) => {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="top-modal-title"
      className="fixed inset-0 z-50 flex items-start justify-center bg-rose-950/40 px-3 pt-4 sm:pt-8 backdrop-blur-[2px]"
    >
      <div className="w-full max-w-lg rounded-2xl border border-rose-200 bg-white p-5 sm:p-6 shadow-xl">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h2
              id="top-modal-title"
              className="text-base sm:text-lg font-bold text-[#1F1218]"
            >
              {title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#59434D]">
              {message}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] rounded-xl border border-rose-200 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#59434D] transition-colors hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-[44px] rounded-xl bg-rose-700 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
