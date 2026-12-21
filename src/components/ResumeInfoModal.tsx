import React from 'react';
import { FileText, X } from 'lucide-react';

interface ResumeInfoModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeInfoModal: React.FC<ResumeInfoModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0F172A]/60 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-[2px] sm:items-center"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#1E3A8A]">
            <FileText className="h-5 w-5" />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-md p-1.5 text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h3 className="mt-4 font-display text-lg font-semibold text-[#0F172A]">
          Resume PDF not attached yet
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
          To enable one-click download, place your resume PDF at{' '}
          <code className="rounded bg-[#F1F5F9] px-1.5 py-0.5 font-mono text-xs text-[#0F172A]">
            public/Manthan_Bhadaliya_Resume.pdf
          </code>{' '}
          and set{' '}
          <code className="rounded bg-[#F1F5F9] px-1.5 py-0.5 font-mono text-xs text-[#0F172A]">
            resumeAvailable: true
          </code>{' '}
          in <code className="font-mono text-xs">src/data/portfolio.ts</code>.
        </p>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-[#1E3A8A] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E40AF]"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
