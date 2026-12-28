import { useState } from 'react';
import {
  Check,
  ChevronRight,
  Info,
  ShoppingBag,
  Undo2,
} from 'lucide-react';
import { BEFORE_AFTER_ITEMS, MEDIA_ASSETS } from '../data/caseStudyData';

export default function BeforeAfterSection() {
  const [selectedPair, setSelectedPair] = useState<
    'price' | 'undo' | 'category' | 'title'
  >('price');
  const [toastVisible, setToastVisible] = useState(true);
  const [catOpen, setCatOpen] = useState(true);
  const [chosenCat, setChosenCat] = useState('Cotton Kurta · कुर्ता');
  const [shopSuffix, setShopSuffix] = useState('Meera Textiles');

  const active =
    BEFORE_AFTER_ITEMS.find((i) => i.id === selectedPair) ??
    BEFORE_AFTER_ITEMS[0];

  return (
    <section
      id="before-after"
      className="py-20 lg:py-28 border-t border-line scroll-mt-20"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="max-w-3xl mb-12">
          <p className="text-[13px] font-medium text-ink-muted mb-3">
            03. Before &amp; after comparisons
          </p>
          <h2 className="font-display text-3xl lg:text-[40px] leading-[1.15] tracking-tight text-ink mb-5">
            Key screen revisions driven directly by testing
          </h2>
          <p className="text-[15px] leading-[1.68] text-ink-secondary max-w-[66ch]">
            Small interaction failures showed up quickly once real sellers and
            buyers touched the prototype. Compare the original state against the
            revised design, along with the exact observation that prompted each
            change.
          </p>
        </div>

        {/* Selector */}
        <div
          className="flex flex-wrap gap-1 p-1 bg-surface-muted rounded-lg w-fit mb-10"
          role="tablist"
          aria-label="Choose a before and after screen pair"
        >
          {BEFORE_AFTER_ITEMS.map((item) => {
            const isActive = item.id === selectedPair;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedPair(item.id)}
                className={`px-4 py-2 text-[13px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-surface text-ink shadow-xs'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {item.id === 'price'
                  ? 'Price field'
                  : item.id === 'undo'
                    ? 'Undo toast'
                    : item.id === 'category'
                      ? 'Category fix'
                      : 'Title & AI wait'}
              </button>
            );
          })}
        </div>

        {/* Testing observation lead */}
        <div className="p-5 rounded-xl bg-surface border border-line mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-[12px] font-medium text-ink-muted mb-1">
              {active.title}
            </p>
            <p className="text-[15px] text-ink leading-[1.55]">
              {active.testingObservation}
            </p>
          </div>
          <span className="text-[12.5px] text-ink-secondary max-w-xs leading-[1.5] md:text-right shrink-0">
            {active.reason}
          </span>
        </div>

        {/* Side-by-Side Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* BEFORE COLUMN */}
          <div className="p-6 lg:p-8 rounded-2xl bg-surface-muted/70 border border-line flex flex-col">
            <div className="flex items-center justify-between gap-2 mb-6">
              <span className="text-[12.5px] font-semibold text-accent">
                Before · Legacy / First prototype
              </span>
              <span className="text-[12px] text-ink-muted">Friction observed</span>
            </div>

            <div className="flex-1 flex items-center justify-center mb-6">
              {selectedPair === 'price' && (
                <div className="w-full max-w-[270px] bg-[#141312] rounded-[26px] p-2.5">
                  <div className="relative aspect-[9/13] rounded-[20px] overflow-hidden">
                    <img
                      src={MEDIA_ASSETS.kurtaMustard}
                      alt="Before design: video feed without visible price"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <p className="text-[13px] font-medium mb-1">
                        Embroidered Cotton Kurta
                      </p>
                      <div className="flex items-center justify-between text-[11.5px] text-white/75 pt-2 border-t border-white/20">
                        <span className="inline-flex items-center gap-1">
                          <Info className="w-3.5 h-3.5" aria-hidden="true" />
                          Tap for price &amp; details
                        </span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {selectedPair === 'undo' && (
                <div className="w-full max-w-[270px] bg-[#141312] rounded-[26px] p-2.5">
                  <div className="relative aspect-[9/13] rounded-[20px] overflow-hidden">
                    <img
                      src={MEDIA_ASSETS.sareeTeal}
                      alt="Before design: accidental add to cart with no undo toast"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                    <div className="absolute top-3 right-3 bg-black/55 text-white px-2.5 py-1 rounded-md text-[11px] font-mono">
                      Cart (2)
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <p className="text-[13px] font-medium mb-1">
                        Teal Silk-Blend Saree
                      </p>
                      <div className="flex items-center justify-between gap-2 mt-2">
                        <span className="font-mono text-[16px]">₹1,299</span>
                        <span className="px-3 py-1.5 rounded-md bg-white/20 text-white text-[11.5px]">
                          Added (no undo)
                        </span>
                      </div>
                      <p className="text-[10.5px] text-white/70 mt-2">
                        Shopper had to leave the feed and open Cart to remove an
                        accidental tap.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {selectedPair === 'category' && (
                <div className="w-full max-w-[270px] bg-surface border border-line-strong rounded-[26px] p-4">
                  <p className="text-[12px] font-semibold text-ink mb-2">
                    Select category (54 options)
                  </p>
                  <div className="space-y-1.5 max-h-[245px] overflow-y-auto text-[12px] text-ink-secondary pr-1">
                    {[
                      'Apparel — Casual Tops',
                      'Apparel — Designer Blouses',
                      'Apparel — Dress Material',
                      'Apparel — Ethnic Bottoms',
                      'Apparel — Formal Shirts',
                      'Apparel — Fusion Tunics',
                      'Apparel — Kurta Sets',
                      'Apparel — Kurtis (Long)',
                      'Apparel — Kurtis (Short)',
                      'Apparel — Lehenga Choli',
                    ].map((opt) => (
                      <div
                        key={opt}
                        className="px-2.5 py-2 rounded-md border border-line bg-canvas flex items-center justify-between"
                      >
                        <span className="truncate">{opt}</span>
                        <ChevronRight className="w-3 h-3 shrink-0 text-ink-muted" />
                      </div>
                    ))}
                    <p className="text-[11px] text-ink-muted text-center pt-1">
                      + 44 more English-only items…
                    </p>
                  </div>
                </div>
              )}

              {selectedPair === 'title' && (
                <div className="w-full max-w-[270px] bg-surface border border-line-strong rounded-[26px] p-4 space-y-4">
                  <div className="p-3 rounded-lg bg-surface-muted text-center py-6">
                    <div className="w-6 h-6 rounded-full border-2 border-line-strong border-t-ink mx-auto animate-spin mb-2" />
                    <p className="text-[12px] text-ink-secondary">
                      Please wait…
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-canvas border border-line">
                    <p className="text-[10.5px] text-ink-muted mb-1">
                      Generated title (locked pattern)
                    </p>
                    <p className="text-[12.5px] text-ink font-medium">
                      Pink Printed Women Co-Ord Set
                    </p>
                    <p className="text-[11px] text-accent mt-1.5">
                      No shop branding · Generic wait message
                    </p>
                  </div>
                </div>
              )}
            </div>

            <p className="text-[13.5px] leading-[1.6] text-ink-secondary pt-4 border-t border-line">
              {active.beforeSummary}
            </p>
          </div>

          {/* AFTER COLUMN */}
          <div className="p-6 lg:p-8 rounded-2xl bg-surface border border-verified/30 flex flex-col">
            <div className="flex items-center justify-between gap-2 mb-6">
              <span className="text-[12.5px] font-semibold text-verified">
                After · Revised &amp; shipped
              </span>
              <span className="text-[12px] text-ink-muted">Interactive</span>
            </div>

            <div className="flex-1 flex items-center justify-center mb-6">
              {selectedPair === 'price' && (
                <div className="w-full max-w-[270px] bg-[#141312] rounded-[26px] p-2.5">
                  <div className="relative aspect-[9/13] rounded-[20px] overflow-hidden">
                    <img
                      src={MEDIA_ASSETS.kurtaMustard}
                      alt="After design: price always visible alongside Add to Cart"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <p className="text-[11px] text-white/80 mb-0.5">
                        Verified · 180+ bought
                      </p>
                      <p className="text-[13px] font-medium mb-2.5">
                        Mustard Cotton Kurta
                      </p>
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="text-[10px] text-white/75 leading-none mb-0.5">
                            Price
                          </p>
                          <p className="font-mono text-[19px] font-medium tabular-nums leading-none">
                            ₹799
                          </p>
                        </div>
                        <span className="px-3.5 py-2 rounded-lg bg-accent text-white text-[12px] font-medium inline-flex items-center gap-1.5">
                          <ShoppingBag className="w-3.5 h-3.5" />
                          Add to Cart
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {selectedPair === 'undo' && (
                <div className="w-full max-w-[270px] bg-[#141312] rounded-[26px] p-2.5">
                  <div className="relative aspect-[9/13] rounded-[20px] overflow-hidden">
                    <img
                      src={MEDIA_ASSETS.sareeTeal}
                      alt="After design: inline Undo toast after tapping Add to Cart"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="font-mono text-[18px] tabular-nums">
                          ₹1,299
                        </span>
                        <button
                          type="button"
                          onClick={() => setToastVisible(true)}
                          className="px-3.5 py-2 rounded-lg bg-accent hover:bg-accent-hover text-white text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          Add to Cart
                        </button>
                      </div>

                      {toastVisible ? (
                        <div className="px-3 py-2.5 rounded-lg bg-white text-ink text-[12px] flex items-center justify-between shadow-md">
                          <span>Added Saree to cart</span>
                          <button
                            type="button"
                            onClick={() => setToastVisible(false)}
                            className="inline-flex items-center gap-1 font-semibold text-accent cursor-pointer"
                          >
                            <Undo2 className="w-3.5 h-3.5" />
                            Undo
                          </button>
                        </div>
                      ) : (
                        <div className="px-3 py-2 rounded-lg bg-white/15 backdrop-blur-xs text-[11px] text-white text-center">
                          Removed. Tap “Add to Cart” to test Undo again.
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {selectedPair === 'category' && (
                <div className="w-full max-w-[270px] bg-surface border border-line-strong rounded-[26px] p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[12px] font-semibold text-ink">
                      Suggested category
                    </span>
                    <button
                      type="button"
                      onClick={() => setCatOpen((v) => !v)}
                      className="text-[11.5px] font-medium text-accent cursor-pointer"
                    >
                      {catOpen ? 'Close' : 'Wrong category?'}
                    </button>
                  </div>

                  <div className="p-2.5 rounded-lg bg-verified-soft border border-verified/30 text-[12px] font-medium text-verified mb-3 flex items-center justify-between">
                    <span>{chosenCat}</span>
                    <Check className="w-3.5 h-3.5" />
                  </div>

                  {catOpen && (
                    <div className="space-y-1.5 text-[11.5px]">
                      <p className="text-[10.5px] text-ink-muted mb-1">
                        8 closely related options (model learns from edit):
                      </p>
                      {[
                        'Cotton Kurta · कुर्ता',
                        'Anarkali Set · अनारकली',
                        'Short Kurti · शॉर्ट कुर्ती',
                        'Ethnic Tunic · ट्यूनिक',
                        'Straight Suit · सलवार सूट',
                      ].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setChosenCat(opt)}
                          className={`w-full px-2.5 py-2 rounded-md border text-left transition-colors cursor-pointer ${
                            chosenCat === opt
                              ? 'border-verified bg-verified-soft/50 text-verified font-medium'
                              : 'border-line bg-canvas text-ink-secondary hover:border-line-strong'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {selectedPair === 'title' && (
                <div className="w-full max-w-[270px] bg-surface border border-line-strong rounded-[26px] p-4 space-y-3.5">
                  <div className="p-3 rounded-lg bg-canvas border border-line space-y-2 text-[11.5px]">
                    <p className="text-verified flex items-center gap-1.5 font-medium">
                      <Check className="w-3.5 h-3.5" />
                      Reading fabric &amp; print
                    </p>
                    <p className="text-verified flex items-center gap-1.5 font-medium">
                      <Check className="w-3.5 h-3.5" />
                      Drafting copy &amp; Hindi category
                    </p>
                    <p className="text-ink font-medium">
                      Ready: 15s video &amp; review draft
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-canvas border border-line">
                    <label
                      htmlFor="shop-suffix-input"
                      className="block text-[10.5px] text-ink-muted mb-1"
                    >
                      Custom shop suffix (try editing)
                    </label>
                    <input
                      id="shop-suffix-input"
                      type="text"
                      value={shopSuffix}
                      onChange={(e) => setShopSuffix(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-[12px] rounded-md border border-line-strong bg-surface text-ink mb-2"
                    />
                    <p className="text-[12px] font-medium text-ink leading-snug">
                      Block-Print Cotton Co-ord Set |{' '}
                      {shopSuffix.trim() || 'Your Shop'}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <p className="text-[13.5px] leading-[1.6] text-ink-secondary pt-4 border-t border-line">
              {active.afterSummary}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
