import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronRight,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Wifi,
} from 'lucide-react';
import {
  EVIDENCE_TRAILS,
  MEDIA_ASSETS,
  type EvidenceTrailItem,
} from '../data/caseStudyData';

const RELATED_CATEGORIES = [
  'Cotton Kurta · कुर्ता',
  'Anarkali Set · अनारकली',
  'Kurti & Palazzo · कुर्ती सेट',
  'Short Kurti · शॉर्ट कुर्ती',
  'Ethnic Tunic · ट्यूनिक',
  'Printed Co-ord · को-ऑर्ड',
  'Festive Kurta · फेस्टिव कुर्ता',
  'Straight Suit · सलवार सूट',
];

function EvidenceMiniScreen({ type }: { type: EvidenceTrailItem['visualType'] }) {
  const [selectedCategory, setSelectedCategory] = useState(
    'Cotton Kurta · कुर्ता',
  );
  const [simpleLanguage, setSimpleLanguage] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState<
    'Minimal' | 'Bold' | 'Playful'
  >('Minimal');
  const [dataSaver, setDataSaver] = useState(false);
  const [addedToast, setAddedToast] = useState(false);

  const triggerCart = () => {
    setAddedToast(true);
  };

  if (type === 'review') {
    return (
      <div className="w-full max-w-[290px] mx-auto bg-surface border border-line-strong rounded-[28px] p-3.5 shadow-sm">
        <div className="flex items-center justify-between text-[11px] text-ink-muted mb-3 px-1">
          <span className="font-medium text-ink">Step 2 of 3 · Review</span>
          <span className="font-mono">~90s flow</span>
        </div>

        <div className="relative h-40 rounded-xl overflow-hidden bg-surface-muted mb-3">
          <img
            src={MEDIA_ASSETS.kurtaMustard}
            alt="Generated 15-second video preview of a mustard cotton kurta"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 text-white">
            <span className="text-[11px] font-medium">15s Video Preview</span>
            <span className="text-[11px] font-mono">{selectedStyle}</span>
          </div>
        </div>

        <div className="flex gap-1 p-1 bg-surface-muted rounded-lg mb-3">
          {(['Minimal', 'Bold', 'Playful'] as const).map((style) => (
            <button
              key={style}
              type="button"
              onClick={() => setSelectedStyle(style)}
              className={`flex-1 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                selectedStyle === style
                  ? 'bg-surface text-ink shadow-xs'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              {style}
            </button>
          ))}
        </div>

        <div className="space-y-2 text-[12px]">
          <div className="p-2.5 rounded-lg bg-canvas border border-line">
            <p className="text-[10.5px] text-ink-muted mb-0.5">
              Title (editable + shop suffix)
            </p>
            <p className="font-medium text-ink leading-snug">
              Mustard Embroidered Cotton Kurta | Meera Textiles
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded-lg bg-canvas border border-line">
              <p className="text-[10.5px] text-ink-muted mb-0.5">Your price</p>
              <p className="font-mono font-medium text-ink tabular-nums">
                ₹799
              </p>
            </div>
            <div className="p-2.5 rounded-lg bg-canvas border border-line">
              <p className="text-[10.5px] text-ink-muted mb-0.5">Suggested</p>
              <p className="font-mono text-ink-secondary tabular-nums">
                ₹720–₹890
              </p>
            </div>
          </div>
        </div>

        <div className="mt-3 py-2.5 rounded-lg bg-ink text-white text-center text-[12px] font-medium">
          Approve &amp; Publish
        </div>
      </div>
    );
  }

  if (type === 'category') {
    return (
      <div className="w-full max-w-[290px] mx-auto bg-surface border border-line-strong rounded-[28px] p-3.5 shadow-sm">
        <div className="flex items-center justify-between text-[11px] text-ink-muted mb-3 px-1">
          <span className="font-medium text-ink">Wrong category?</span>
          <span className="font-mono">8 close matches</span>
        </div>

        <div className="p-2.5 rounded-lg bg-accent-soft border border-accent/25 text-[12px] mb-3">
          <p className="text-accent font-medium text-[11px] mb-0.5">
            AI guessed: Men’s Shirt
          </p>
          <p className="text-ink-secondary text-[11.5px]">
            Tap the closest match below instead of scanning 50+ options.
          </p>
        </div>

        <div className="space-y-1.5 max-h-[210px] overflow-y-auto pr-0.5">
          {RELATED_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`w-full px-3 py-2 rounded-lg text-left text-[12px] flex items-center justify-between border transition-colors cursor-pointer ${
                  active
                    ? 'bg-verified-soft border-verified/40 text-verified font-medium'
                    : 'bg-canvas border-line text-ink-secondary hover:border-line-strong'
                }`}
              >
                <span>{cat}</span>
                {active && <Check className="w-3.5 h-3.5 shrink-0" />}
              </button>
            );
          })}
        </div>

        <p className="mt-3 text-[11px] text-ink-muted text-center">
          Correction saved to improve future AI suggestions.
        </p>
      </div>
    );
  }

  if (type === 'language') {
    return (
      <div className="w-full max-w-[290px] mx-auto bg-surface border border-line-strong rounded-[28px] p-3.5 shadow-sm">
        <div className="flex items-center justify-between text-[11px] text-ink-muted mb-3 px-1">
          <span className="font-medium text-ink">Description &amp; Category</span>
          <span className="font-mono">V1 workaround</span>
        </div>

        <div className="p-3 rounded-lg bg-canvas border border-line mb-3">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11px] font-medium text-ink-muted">
              AI-drafted copy
            </span>
            <button
              type="button"
              onClick={() => setSimpleLanguage((s) => !s)}
              className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                simpleLanguage
                  ? 'bg-ink text-white'
                  : 'bg-surface-muted text-ink hover:bg-line'
              }`}
            >
              {simpleLanguage ? 'Standard English' : 'Simpler language'}
            </button>
          </div>
          <p className="text-[12.5px] leading-[1.55] text-ink">
            {simpleLanguage
              ? 'Soft mustard cotton kurta with light mirror work. Comfortable for daily wear and festivals. Easy wash. Sizes M to XXL.'
              : 'Artisanal ochre-toned breathable cotton kurta featuring delicate mirror-work yoke embroidery, suited for festive gatherings and everyday silhouettes.'}
          </p>
        </div>

        <div className="p-3 rounded-lg bg-canvas border border-line mb-3">
          <p className="text-[10.5px] text-ink-muted mb-1">
            Category label (Hindi terms added)
          </p>
          <p className="text-[12.5px] font-medium text-ink">
            Ethnic Wear / Kurta · कुर्ता / एथनिक वियर
          </p>
        </div>

        <div className="p-2.5 rounded-lg bg-surface-muted text-[11.5px] text-ink-secondary">
          Uses your phone’s native Hindi keyboard when typing edits or shop
          names—no backend delay required.
        </div>
      </div>
    );
  }

  if (type === 'feed') {
    return (
      <div className="w-full max-w-[290px] mx-auto bg-[#121110] rounded-[28px] p-2.5 shadow-sm">
        <div className="relative aspect-[9/14] rounded-[22px] overflow-hidden bg-neutral-800">
          <img
            src={MEDIA_ASSETS.sareeTeal}
            alt="Teal silk-blend saree displayed in the vertical video shopping feed"
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover object-top transition-all ${
              dataSaver ? 'brightness-95 saturate-90' : ''
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/35" />

          {/* Top bar */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-white text-[11px]">
            <span className="font-medium">
              {dataSaver ? 'Data Saver on' : 'Preloaded 3/3'}
            </span>
            <button
              type="button"
              onClick={() => setDataSaver((d) => !d)}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-black/45 backdrop-blur-xs text-[10.5px] cursor-pointer"
            >
              <Wifi className="w-3 h-3" aria-hidden="true" />
              <span>{dataSaver ? 'HD' : 'Data Saver'}</span>
            </button>
          </div>

          {/* Bottom overlay */}
          <div className="absolute bottom-3 left-3 right-3 text-white">
            <div className="flex items-center gap-1.5 text-[11px] text-white/85 mb-1.5">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Verified seller · Replies in 15m</span>
            </div>
            <p className="text-[13px] font-medium leading-snug mb-1">
              Teal Silk-Blend Saree with Zari Border
            </p>
            <p className="text-[11px] text-white/75 mb-3">
              240+ bought · Tap for fabric details
            </p>

            <div className="flex items-center justify-between gap-2">
              <span className="text-[18px] font-mono font-medium tabular-nums">
                ₹1,299
              </span>
              <button
                type="button"
                onClick={triggerCart}
                className="px-3.5 py-2 rounded-lg bg-accent hover:bg-accent-hover text-white text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add to Cart</span>
              </button>
            </div>

            {addedToast && (
              <div className="mt-2.5 px-3 py-2 rounded-lg bg-white text-ink text-[11.5px] flex items-center justify-between">
                <span>Added to cart</span>
                <button
                  type="button"
                  onClick={() => setAddedToast(false)}
                  className="font-semibold text-accent cursor-pointer"
                >
                  Undo
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // loading state
  return (
    <div className="w-full max-w-[290px] mx-auto bg-surface border border-line-strong rounded-[28px] p-4 shadow-sm">
      <div className="flex items-center justify-between text-[11px] text-ink-muted mb-4">
        <span className="font-medium text-ink">Creating your draft</span>
        <span className="font-mono">Step 1 → 2</span>
      </div>

      <div className="h-32 rounded-xl overflow-hidden bg-surface-muted mb-4 relative">
        <img
          src={MEDIA_ASSETS.coordRose}
          alt="Uploaded block-print co-ord photo being processed into a draft listing"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-white/95 flex items-center justify-center text-ink">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="space-y-3 text-[12.5px]">
        <div className="flex items-center gap-2.5 text-verified">
          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Reading garment photo &amp; colors</span>
        </div>
        <div className="flex items-center gap-2.5 text-verified">
          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Drafting title &amp; Hindi-friendly category</span>
        </div>
        <div className="flex items-center gap-2.5 text-ink font-medium">
          <span className="w-4 h-4 flex items-center justify-center font-mono text-[11px] text-accent">
            3/3
          </span>
          <span>Preparing 15-second video preview…</span>
        </div>
      </div>

      <p className="mt-4 pt-3 border-t border-line text-[11.5px] text-ink-muted">
        Clear step messages reassured sellers who previously thought the screen
        had frozen on slower networks.
      </p>
    </div>
  );
}

export default function DecisionTrails() {
  const [selectedId, setSelectedId] = useState(EVIDENCE_TRAILS[0].id);
  const active =
    EVIDENCE_TRAILS.find((item) => item.id === selectedId) ??
    EVIDENCE_TRAILS[0];

  return (
    <section
      id="decisions"
      className="py-20 lg:py-28 border-t border-line bg-surface scroll-mt-20"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="max-w-3xl mb-12">
          <p className="text-[13px] font-medium text-ink-muted mb-3">
            02. Evidence trail for major decisions
          </p>
          <h2 className="font-display text-3xl lg:text-[40px] leading-[1.15] tracking-tight text-ink mb-5">
            Quote → insight → design change → interactive screen
          </h2>
          <p className="text-[15px] leading-[1.68] text-ink-secondary max-w-[66ch]">
            Every core product decision traces directly back to seller
            interviews, observed failures, or buyer constraints. Select a
            decision below to inspect the reasoning and try its screen.
          </p>
        </div>

        {/* Decision Selector Tabs */}
        <div
          className="flex flex-wrap gap-2 mb-10 border-b border-line pb-5"
          role="tablist"
          aria-label="Select a design decision evidence trail"
        >
          {EVIDENCE_TRAILS.map((item, idx) => {
            const isSelected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(item.id)}
                className={`px-4 py-2 text-[13px] font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
                  isSelected
                    ? 'bg-ink text-white border-ink'
                    : 'bg-canvas text-ink-secondary border-line hover:text-ink hover:border-line-strong'
                }`}
              >
                <span className="font-mono text-[11px] opacity-75 tabular-nums">
                  0{idx + 1}
                </span>
                <span>{item.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Trail Content Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 7 cols: Reasoning Chain */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 rounded-xl bg-canvas border border-line">
              <p className="text-[12px] font-medium text-ink-muted mb-2 flex items-center justify-between gap-3">
                <span>1. Evidence · Quote or observation</span>
                <span className="font-mono text-[11px]">
                  {active.evidenceLabel}
                </span>
              </p>
              <p className="font-display text-[21px] leading-[1.4] text-ink">
                {active.quoteOrObservation}
              </p>
            </div>

            <div className="flex justify-center text-line-strong" aria-hidden="true">
              <ArrowRight className="w-4 h-4 rotate-90" />
            </div>

            <div className="p-6 rounded-xl bg-canvas border border-line">
              <p className="text-[12px] font-medium text-ink-muted mb-2">
                2. UX insight
              </p>
              <p className="text-[15.5px] leading-[1.68] text-ink">
                {active.insight}
              </p>
            </div>

            <div className="flex justify-center text-line-strong" aria-hidden="true">
              <ArrowRight className="w-4 h-4 rotate-90" />
            </div>

            <div className="p-6 rounded-xl bg-verified-soft/70 border border-verified/25">
              <p className="text-[12px] font-medium text-verified mb-2">
                3. Design change shipped
              </p>
              <p className="text-[15.5px] leading-[1.68] text-ink">
                {active.designChange}
              </p>
            </div>

            <div className="pt-2 flex items-center gap-2 text-[13px] text-ink-muted">
              <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                The preview on the right is interactive—click controls inside it
                to test the exact behavior.
              </span>
            </div>
          </div>

          {/* Right 5 cols: Screen Evidence */}
          <div className="lg:col-span-5 flex flex-col items-center lg:sticky lg:top-24">
            <div className="w-full p-6 rounded-2xl bg-canvas border border-line">
              <div className="text-center mb-5">
                <p className="text-[12px] font-mono text-ink-muted mb-1">
                  4. Screen artifact
                </p>
                <h3 className="text-[15px] font-semibold text-ink">
                  {active.screenTitle}
                </h3>
              </div>

              <EvidenceMiniScreen type={active.visualType} />

              <p className="text-[12.5px] leading-[1.55] text-ink-secondary text-center mt-5 max-w-[34ch] mx-auto">
                {active.screenCaption}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
