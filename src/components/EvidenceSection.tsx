import { useState } from 'react';
import { AlertCircle, ArrowDown, ArrowRight, Eye, EyeOff } from 'lucide-react';
import {
  AFFINITY_NOTES,
  AFFINITY_THEMES,
  OLD_LISTING_FUNNEL,
  type AffinityThemeId,
} from '../data/caseStudyData';

export default function EvidenceSection() {
  const [activeTheme, setActiveTheme] = useState<AffinityThemeId>('all');
  const [showTemplateSlots, setShowTemplateSlots] = useState(true);

  const currentThemeMeta =
    AFFINITY_THEMES.find((t) => t.id === activeTheme) ?? AFFINITY_THEMES[0];

  const visibleNotes = AFFINITY_NOTES.filter((note) => {
    if (!showTemplateSlots && note.sourceStatus === 'placeholder') {
      return false;
    }
    return activeTheme === 'all' ? true : note.theme === activeTheme;
  });

  return (
    <section
      id="evidence"
      className="py-20 lg:py-28 border-t border-line scroll-mt-20"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <p className="text-[13px] font-medium text-ink-muted mb-3">
            01. Research &amp; problem evidence
          </p>
          <h2 className="font-display text-3xl lg:text-[40px] leading-[1.15] tracking-tight text-ink mb-5">
            Interview notes, affinity synthesis, and where the old flow broke
          </h2>
          <p className="text-[15px] leading-[1.68] text-ink-secondary max-w-[66ch]">
            Over three weeks, I interviewed 12 sellers in Surat, Jaipur, and
            Lucknow, observed 5 usability sessions on the legacy app, and
            audited Meesho, Instagram Shopping, Flipkart Seller Hub, and Amazon
            Seller Central. Below is only what the project notes support—raw
            participant slots are explicitly marked so nothing is invented.
          </p>
        </div>

        {/* Affinity Map Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-line">
          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-surface-muted rounded-lg w-fit"
            role="tablist"
            aria-label="Filter affinity map themes"
          >
            {AFFINITY_THEMES.map((theme) => {
              const isActive = activeTheme === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTheme(theme.id)}
                  className={`px-3.5 py-2 text-[13px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-surface text-ink shadow-xs'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {theme.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowTemplateSlots((prev) => !prev)}
            className="inline-flex items-center gap-2 text-[13px] font-medium text-ink-secondary hover:text-ink transition-colors whitespace-nowrap shrink-0 w-fit cursor-pointer"
          >
            {showTemplateSlots ? (
              <EyeOff className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>
              {showTemplateSlots
                ? 'Hide raw-log slots'
                : 'Show raw-log slots (S01–S12)'}
            </span>
          </button>
        </div>

        {/* Selected Theme Summary */}
        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 py-6">
          <p className="text-[15px] text-ink max-w-[70ch] leading-[1.6]">
            {currentThemeMeta.insight}
          </p>
          <span className="text-[12px] font-mono text-ink-muted whitespace-nowrap shrink-0 tabular-nums">
            {currentThemeMeta.countLabel}
          </span>
        </div>

        {/* Affinity Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleNotes.map((note) => {
            const isPlaceholder = note.sourceStatus === 'placeholder';
            const isVerbatim = note.sourceStatus === 'verbatim';

            return (
              <article
                key={note.id}
                className={`p-6 rounded-xl flex flex-col justify-between gap-5 ${
                  isPlaceholder
                    ? 'bg-surface-muted/60 border border-dashed border-line-strong'
                    : 'bg-surface border border-line'
                }`}
              >
                <div>
                  <div className="text-[12px] text-ink-muted mb-3 flex items-center gap-1.5 flex-wrap">
                    <span
                      className={
                        isVerbatim
                          ? 'text-verified font-medium'
                          : isPlaceholder
                            ? 'text-caution font-medium'
                            : 'text-ink-secondary font-medium'
                      }
                    >
                      {isVerbatim
                        ? 'Verbatim quote'
                        : isPlaceholder
                          ? 'Insert raw note'
                          : 'Recorded finding'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{note.city}</span>
                  </div>

                  <p
                    className={
                      note.isQuote
                        ? 'font-display text-[19px] leading-[1.45] text-ink'
                        : isPlaceholder
                          ? 'text-[14px] leading-[1.6] text-ink-muted'
                          : 'text-[14.5px] leading-[1.62] text-ink-secondary'
                    }
                  >
                    {note.content}
                  </p>
                </div>

                <div className="pt-4 border-t border-line/80 text-[12px] text-ink-muted flex items-center justify-between gap-3">
                  <span className="truncate">{note.participant}</span>
                  <span className="font-mono shrink-0 text-[11px]">
                    {AFFINITY_THEMES.find((t) => t.id === note.theme)?.label}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Old-Flow 7-Step Drop-Off Funnel */}
        <div className="mt-24 pt-16 border-t border-line">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-ink-muted mb-2">
                Legacy listing flow audit · 5 usability sessions
              </p>
              <h3 className="font-display text-2xl lg:text-[32px] leading-[1.2] tracking-tight text-ink mb-3">
                Where sellers stalled across the 7-step manual form
              </h3>
              <p className="text-[15px] leading-[1.65] text-ink-secondary">
                Completing one listing took roughly 8–10 minutes. Two steps
                consistently caused abandonment: choosing from 50+ flat
                categories and writing product descriptions from a blank field.
              </p>
            </div>
            <p className="text-[12.5px] text-caution bg-caution-soft px-4 py-2.5 rounded-lg max-w-sm leading-[1.5]">
              Honesty note: Exact per-step failure counts (X/5 testers) were not
              logged in the source PDF. Add session tallies before submitting.
            </p>
          </div>

          {/* 7-Step Funnel Visual */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3 items-stretch">
            {OLD_LISTING_FUNNEL.map((item, idx) => {
              const isDropoff = item.status === 'dropoff';
              return (
                <div key={item.step} className="relative flex flex-col">
                  <div
                    className={`flex-1 p-4 rounded-xl flex flex-col justify-between gap-3 ${
                      isDropoff
                        ? 'bg-accent-soft border border-accent/40'
                        : 'bg-surface border border-line'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className={`font-mono text-[12px] tabular-nums font-medium ${
                            isDropoff ? 'text-accent' : 'text-ink-muted'
                          }`}
                        >
                          Step 0{item.step}
                        </span>
                        {isDropoff && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-accent">
                            <AlertCircle
                              className="w-3.5 h-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            Drop-off
                          </span>
                        )}
                      </div>
                      <h4 className="text-[14px] font-semibold text-ink leading-[1.35] mb-1.5">
                        {item.label}
                      </h4>
                      <p className="text-[12.5px] leading-[1.5] text-ink-secondary">
                        {item.description}
                      </p>
                    </div>

                    {isDropoff && (
                      <div className="pt-3 border-t border-accent/20">
                        <div className="h-1.5 w-full rounded-full bg-accent/15 overflow-hidden mb-1.5">
                          <div className="h-full w-3/4 bg-accent rounded-full" />
                        </div>
                        <p className="text-[11px] leading-[1.4] text-accent font-medium">
                          High abandonment
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Connector arrow on desktop */}
                  {idx < OLD_LISTING_FUNNEL.length - 1 && (
                    <div
                      className="hidden lg:flex absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 w-2 h-2 items-center justify-center text-line-strong"
                      aria-hidden="true"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  )}
                  {idx < OLD_LISTING_FUNNEL.length - 1 && (
                    <div
                      className="flex sm:hidden justify-center py-1 text-line-strong"
                      aria-hidden="true"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Explicit breakdown of the two drop-off points */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {OLD_LISTING_FUNNEL.filter((s) => s.status === 'dropoff').map(
              (point) => (
                <div
                  key={point.step}
                  className="p-5 bg-surface border border-line rounded-xl"
                >
                  <p className="text-[12px] font-mono text-accent mb-1.5 tabular-nums">
                    Failure point · Step 0{point.step} ({point.label})
                  </p>
                  <p className="text-[14px] leading-[1.6] text-ink-secondary">
                    {point.frictionNote}
                  </p>
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
