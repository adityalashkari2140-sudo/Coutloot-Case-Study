import {
  BETA_METRICS,
  PROTOTYPE_FINDINGS,
  REFLECTIONS,
  REJECTED_OPTIONS,
} from '../data/caseStudyData';

export default function TestingAndRejected() {
  return (
    <section
      id="testing"
      className="py-20 lg:py-28 border-t border-line bg-surface scroll-mt-20"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 space-y-24">
        {/* 04. Prototype Test Results */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-ink-muted mb-3">
                04. Prototype testing &amp; beta evaluation
              </p>
              <h2 className="font-display text-3xl lg:text-[40px] leading-[1.15] tracking-tight text-ink mb-4">
                What changed after 5 seller tests and a 200-user beta
              </h2>
              <p className="text-[15px] leading-[1.68] text-ink-secondary">
                Before launch, I ran moderated prototype sessions with 5 sellers
                in Surat on the new listing flow. In parallel, we split 200 beta
                users between the legacy static grid and the new vertical video
                feed for two weeks.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-caution-soft text-caution text-[12.5px] leading-[1.55] max-w-sm">
              <strong className="font-semibold">Recorded count check:</strong>{' '}
              The summary PDF does not record the exact X/5 task completion
              count from the 5 Surat sessions. Insert the real session tally
              here rather than estimating it.
            </div>
          </div>

          <div className="border-t border-line overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-line text-[12px] text-ink-muted">
                  <th className="py-3.5 pr-6 font-medium">What we observed</th>
                  <th className="py-3.5 pr-6 font-medium">What changed</th>
                  <th className="py-3.5 pr-6 font-medium">Session source</th>
                  <th className="py-3.5 font-medium text-right">Release</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-[14px]">
                {PROTOTYPE_FINDINGS.map((row) => (
                  <tr key={row.heard} className="align-top">
                    <td className="py-4 pr-6 text-ink font-medium">
                      {row.heard}
                    </td>
                    <td className="py-4 pr-6 text-ink-secondary">
                      {row.changed}
                    </td>
                    <td className="py-4 pr-6 text-[13px] text-ink-muted whitespace-nowrap">
                      {row.scope}
                    </td>
                    <td className="py-4 text-right whitespace-nowrap">
                      <span
                        className={`text-[12.5px] font-medium ${
                          row.release === 'V1 Shipped'
                            ? 'text-verified'
                            : 'text-ink-secondary'
                        }`}
                      >
                        {row.release}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 05. Beta Test Method & Results */}
        <div className="pt-16 border-t border-line">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12 items-start">
            <div className="lg:col-span-6">
              <p className="text-[13px] font-medium text-ink-muted mb-3">
                05. Beta test method &amp; outcomes
              </p>
              <h3 className="font-display text-2xl lg:text-[34px] leading-[1.18] tracking-tight text-ink mb-4">
                Faster listing and longer buyer sessions
              </h3>
              <p className="text-[15px] leading-[1.68] text-ink-secondary">
                The redesign launched in late 2023. The product team shared
                approximate internal analytics comparing the legacy flow and
                static grid against the AI-assisted flow and vertical video
                feed.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-canvas border border-line">
                <p className="text-[12px] text-ink-muted mb-1">
                  Test cohort &amp; duration
                </p>
                <p className="font-mono text-[20px] font-medium text-ink tabular-nums mb-1">
                  200 users · 2 weeks
                </p>
                <p className="text-[12.5px] text-ink-secondary leading-[1.5]">
                  Split between control (old static image grid) and treatment
                  (vertical video feed).
                </p>
              </div>
              <div className="p-5 rounded-xl bg-canvas border border-line">
                <p className="text-[12px] text-ink-muted mb-1">
                  Verification status
                </p>
                <p className="text-[15px] font-semibold text-ink mb-1">
                  Marked where approximate
                </p>
                <p className="text-[12.5px] text-ink-secondary leading-[1.5]">
                  Only step count (7 → 3) is exact from the IA. Time and session
                  figures are approximate internal analytics.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {BETA_METRICS.map((metric) => {
              const beforePct = Math.round(
                (metric.beforeNumeric / metric.maxNumeric) * 100,
              );
              const afterPct = Math.round(
                (metric.afterNumeric / metric.maxNumeric) * 100,
              );
              const isApprox = metric.accuracy.startsWith('Approximate');

              return (
                <div
                  key={metric.measure}
                  className="p-6 rounded-xl bg-canvas border border-line"
                >
                  <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 mb-5">
                    <div>
                      <h4 className="text-[16px] font-semibold text-ink">
                        {metric.measure}
                      </h4>
                      <p className="text-[12.5px] text-ink-muted mt-0.5">
                        <span
                          className={
                            isApprox
                              ? 'text-caution font-medium'
                              : 'text-verified font-medium'
                          }
                        >
                          {metric.accuracy}
                        </span>
                        <span className="mx-1.5" aria-hidden="true">
                          ·
                        </span>
                        <span>{metric.unit}</span>
                      </p>
                    </div>
                    <span className="font-mono text-[13px] font-medium text-ink tabular-nums">
                      {metric.directionLabel}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="grid grid-cols-12 items-center gap-3">
                      <span className="col-span-3 sm:col-span-2 text-[12px] text-ink-muted">
                        Before / control
                      </span>
                      <div className="col-span-6 sm:col-span-8 h-3 rounded-full bg-surface-muted overflow-hidden">
                        <div
                          className="h-full rounded-full bg-line-strong"
                          style={{ width: `${beforePct}%` }}
                        />
                      </div>
                      <span className="col-span-3 sm:col-span-2 text-right font-mono text-[13px] text-ink-secondary tabular-nums">
                        {metric.before}
                      </span>
                    </div>

                    <div className="grid grid-cols-12 items-center gap-3">
                      <span className="col-span-3 sm:col-span-2 text-[12px] font-medium text-ink">
                        After / video
                      </span>
                      <div className="col-span-6 sm:col-span-8 h-3 rounded-full bg-surface-muted overflow-hidden">
                        <div
                          className="h-full rounded-full bg-verified"
                          style={{ width: `${afterPct}%` }}
                        />
                      </div>
                      <span className="col-span-3 sm:col-span-2 text-right font-mono text-[13px] font-semibold text-ink tabular-nums">
                        {metric.after}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 06. Rejected-Options Log */}
        <div className="pt-16 border-t border-line">
          <div className="max-w-3xl mb-10">
            <p className="text-[13px] font-medium text-ink-muted mb-3">
              06. Rejected-options log
            </p>
            <h3 className="font-display text-2xl lg:text-[34px] leading-[1.18] tracking-tight text-ink mb-4">
              What I chose not to build—and why
            </h3>
            <p className="text-[15px] leading-[1.68] text-ink-secondary">
              Strong UX judgment often shows up in what gets cut. Three popular
              ideas were explicitly dropped or deferred during exploration and
              scoping.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {REJECTED_OPTIONS.map((item) => (
              <article
                key={item.id}
                className="p-6 rounded-xl bg-canvas border border-line flex flex-col justify-between gap-6"
              >
                <div>
                  <p className="text-[12px] font-medium text-accent mb-2">
                    Rejected option
                  </p>
                  <h4 className="font-display text-[22px] leading-[1.28] text-ink mb-3">
                    {item.option}
                  </h4>
                  <p className="text-[12.5px] text-ink-muted mb-4">
                    Explored for: {item.exploredFor}
                  </p>
                  <p className="text-[14px] leading-[1.62] text-ink-secondary">
                    {item.whyDropped}
                  </p>
                </div>

                <div className="pt-4 border-t border-line">
                  <p className="text-[12px] font-medium text-verified mb-1">
                    What shipped instead
                  </p>
                  <p className="text-[13.5px] leading-[1.55] text-ink">
                    {item.whatShippedInstead}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 07. What I Would Do Differently */}
        <div className="pt-16 border-t border-line">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-ink-muted mb-3">
                07. Retrospective
              </p>
              <h3 className="font-display text-2xl lg:text-[32px] leading-[1.2] tracking-tight text-ink mb-4">
                What I would do differently
              </h3>
              <p className="font-display italic text-[19px] leading-[1.45] text-ink-secondary">
                “AI should give people a better starting point while leaving the
                final decision with them.”
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-line border-t border-b border-line">
              {REFLECTIONS.map((item, idx) => (
                <div key={item.title} className="py-5 flex gap-5">
                  <span className="font-mono text-[13px] text-ink-muted tabular-nums shrink-0 pt-0.5">
                    0{idx + 1}
                  </span>
                  <div>
                    <h4 className="text-[15.5px] font-semibold text-ink mb-1">
                      {item.title}
                    </h4>
                    <p className="text-[14px] leading-[1.62] text-ink-secondary">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
