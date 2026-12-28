/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ArrowDownRight, Play } from 'lucide-react';
import EvidenceSection from './components/EvidenceSection';
import DecisionTrails from './components/DecisionTrails';
import BeforeAfterSection from './components/BeforeAfterSection';
import TestingAndRejected from './components/TestingAndRejected';
import FlowRecordingPlayer from './components/FlowRecordingPlayer';
import HiringSummaryModal from './components/HiringSummaryModal';
import { HERO_METRICS, MEDIA_ASSETS } from './data/caseStudyData';

export default function App() {
  const [summaryOpen, setSummaryOpen] = useState(false);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-xs border-b border-line">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-display text-[19px] font-medium tracking-tight text-ink whitespace-nowrap shrink-0"
          >
            Coutloot Case Study
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            className="hidden md:flex items-center gap-6 text-[13.5px] font-medium text-ink-secondary"
            aria-label="Case study sections"
          >
            <a
              href="#evidence"
              className="hover:text-ink hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Evidence
            </a>
            <a
              href="#decisions"
              className="hover:text-ink hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Decisions
            </a>
            <a
              href="#before-after"
              className="hover:text-ink hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Before &amp; After
            </a>
            <a
              href="#testing"
              className="hover:text-ink hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Testing
            </a>
            <a
              href="#flow"
              className="hover:text-ink hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              30s Flow
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <button
            type="button"
            onClick={() => setSummaryOpen(true)}
            className="px-4 py-2 text-[13px] font-medium text-white bg-ink hover:bg-black rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Hiring Summary
          </button>
        </div>
      </header>

      <main id="top">
        {/* Hero Split Section */}
        <section className="pt-14 pb-16 lg:pt-20 lg:pb-20">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Narrative Column */}
              <div className="lg:col-span-6 flex flex-col justify-between gap-8">
                <div>
                  <p className="text-[13px] text-ink-muted mb-5 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span>Lead &amp; sole UX designer</span>
                    <span aria-hidden="true">·</span>
                    <span>2023–2024</span>
                    <span aria-hidden="true">·</span>
                    <span>iOS &amp; Android</span>
                    <span aria-hidden="true">·</span>
                    <span>AI listing &amp; video commerce</span>
                  </p>

                  <h1 className="font-display text-[36px] sm:text-[44px] lg:text-[52px] leading-[1.08] tracking-[-0.02em] text-ink mb-6">
                    Helping sellers list faster and buyers discover through
                    video
                  </h1>

                  <p className="text-[16px] lg:text-[17px] leading-[1.65] text-ink-secondary max-w-[54ch]">
                    Sellers in tier-2 and tier-3 India faced an 8–10 minute
                    manual listing form, while buyers scrolled a static image
                    grid that hid how garments looked in use. I designed an
                    editable AI-assisted listing flow and a low-bandwidth
                    vertical video feed—cutting listing effort while keeping
                    sellers in control.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <a
                    href="#flow"
                    className="px-5 py-3 rounded-lg bg-accent hover:bg-accent-hover text-white text-[14px] font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                    <span>Watch 30s flow</span>
                  </a>
                  <a
                    href="#evidence"
                    className="text-[14px] font-medium text-ink hover:text-accent inline-flex items-center gap-1.5 underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Explore UX evidence</span>
                    <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right Focal Visual Column */}
              <div className="lg:col-span-6 flex flex-col">
                <div className="flex-1 rounded-2xl overflow-hidden bg-surface-muted border border-line min-h-[300px]">
                  <img
                    src={MEDIA_ASSETS.heroShop}
                    alt="Apparel seller in Surat photographing an embroidered cotton kurta on a smartphone"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-[12.5px] text-ink-muted mt-3">
                  Representative scene of Coutloot’s target workflow: small
                  ethnic-wear sellers photographing stock directly on mobile in
                  Surat, Jaipur, and Lucknow.
                </p>
              </div>
            </div>

            {/* Full-Width 4-Column Outcomes Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-14 pt-10 border-t border-line">
              {HERO_METRICS.map((metric) => (
                <div key={metric.id} className="p-4 sm:p-5 rounded-xl bg-surface border border-line">
                  <p className="font-mono text-[26px] sm:text-[32px] font-medium tracking-tight text-ink tabular-nums leading-none mb-2">
                    {metric.value}
                  </p>
                  <p className="text-[13.5px] font-semibold text-ink mb-1">
                    {metric.label}
                  </p>
                  <p className="text-[12px] text-ink-muted">
                    <span
                      className={
                        metric.status === 'approximate'
                          ? 'text-caution font-medium'
                          : 'text-verified font-medium'
                      }
                    >
                      {metric.status === 'approximate'
                        ? 'Approximate'
                        : 'Exact'}
                    </span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span>{metric.note}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Concise Context & Framing Band */}
        <section className="py-16 border-t border-line bg-surface">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4">
                <p className="text-[13px] font-medium text-ink-muted mb-2">
                  Context &amp; role
                </p>
                <h2 className="font-display text-[26px] leading-[1.2] text-ink mb-3">
                  A two-sided marketplace with friction on both ends
                </h2>
                <p className="text-[14px] leading-[1.65] text-ink-secondary">
                  Competing with Meesho, Instagram Shopping, and WhatsApp
                  selling, Coutloot rebuilt its app around video and AI. I
                  partnered with 2 PMs, the AI team, 3 engineers, and business
                  leadership from discovery through post-launch iteration.
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl bg-canvas border border-line">
                  <p className="text-[12px] font-medium text-ink-muted mb-2">
                    Core design question 01 · Supply
                  </p>
                  <p className="font-display text-[20px] leading-[1.35] text-ink mb-3">
                    How might we make listing dramatically faster while sellers
                    stay in control?
                  </p>
                  <p className="text-[13.5px] leading-[1.6] text-ink-secondary">
                    Sellers resisted starting from a blank page—and equally
                    resisted publishing unseen AI output without checking copy
                    and price.
                  </p>
                </div>

                <div className="p-6 rounded-xl bg-canvas border border-line">
                  <p className="text-[12px] font-medium text-ink-muted mb-2">
                    Core design question 02 · Demand
                  </p>
                  <p className="font-display text-[20px] leading-[1.35] text-ink mb-3">
                    How might we bring video habits into shopping without losing
                    purchase intent?
                  </p>
                  <p className="text-[13.5px] leading-[1.6] text-ink-secondary">
                    Video had to load gracefully on slower connections while
                    keeping price, trust signals, and cart actions reachable by
                    thumb.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Evidence Sections */}
        <EvidenceSection />
        <DecisionTrails />
        <BeforeAfterSection />
        <TestingAndRejected />
        <FlowRecordingPlayer />
      </main>

      {/* Clean Quiet Footer */}
      <footer className="py-12 border-t border-line bg-surface">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] text-ink-muted">
          <p>
            Coutloot UX Case Study · Lead &amp; Sole UX Designer · 2023–2024
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setSummaryOpen(true)}
              className="hover:text-ink underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              Hiring summary &amp; filtering notes
            </button>
            <a
              href="#top"
              className="hover:text-ink transition-colors whitespace-nowrap"
            >
              Back to top
            </a>
          </div>
        </div>
      </footer>

      <HiringSummaryModal
        open={summaryOpen}
        onClose={() => setSummaryOpen(false)}
      />
    </div>
  );
}
