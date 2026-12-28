import { useEffect } from 'react';
import { X } from 'lucide-react';
import { FILTERING_AUDIT, HERO_METRICS } from '../data/caseStudyData';

interface HiringSummaryModalProps {
  open: boolean;
  onClose: () => void;
}

export default function HiringSummaryModal({
  open,
  onClose,
}: HiringSummaryModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="hiring-summary-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-canvas border border-line rounded-2xl shadow-xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-line">
          <div>
            <p className="text-[12px] font-medium text-ink-muted mb-1">
              Executive brief · 20-second scan
            </p>
            <h2
              id="hiring-summary-title"
              className="font-display text-2xl sm:text-[28px] leading-tight text-ink"
            >
              Coutloot Hiring Manager Summary
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close hiring summary"
            className="p-2 rounded-lg text-ink-secondary hover:text-ink hover:bg-surface-muted transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-6 space-y-6 text-[14px] leading-[1.65] text-ink-secondary">
          <div>
            <h3 className="text-[13px] font-semibold text-ink mb-2">
              Role &amp; cross-functional scope
            </h3>
            <p>
              Lead and sole UX designer (2023–2024, iOS &amp; Android). Owned
              research, problem definition, information architecture,
              interaction design, prototyping, usability testing, handoff, and
              post-launch iteration alongside 2 PMs, the AI team, 3 engineers,
              and leadership.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {HERO_METRICS.map((m) => (
              <div
                key={m.id}
                className="p-3.5 rounded-xl bg-surface border border-line"
              >
                <p className="font-mono text-[18px] font-medium text-ink tabular-nums">
                  {m.value}
                </p>
                <p className="text-[12px] font-medium text-ink-secondary mt-0.5">
                  {m.label}
                </p>
                <p className="text-[11px] text-ink-muted mt-0.5">
                  {m.status === 'verified' ? 'Exact IA' : 'Approx.'}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-line">
            <h3 className="text-[13px] font-semibold text-ink mb-2">
              What was filtered out from the raw PDF
            </h3>
            <ul className="space-y-1.5 list-disc pl-5 text-[13.5px]">
              {FILTERING_AUDIT.trimmed.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-caution-soft text-caution">
            <h3 className="text-[13px] font-semibold mb-2">
              Raw evidence to attach before a final interview loop
            </h3>
            <ul className="space-y-1.5 list-disc pl-5 text-[13px] leading-[1.55]">
              {FILTERING_AUDIT.flaggedBeforeSending.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t border-line flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-ink hover:bg-black text-white text-[13px] font-medium cursor-pointer"
          >
            Back to case study
          </button>
        </div>
      </div>
    </div>
  );
}
