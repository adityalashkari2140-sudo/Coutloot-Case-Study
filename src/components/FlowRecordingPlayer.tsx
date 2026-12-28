import { useEffect, useState } from 'react';
import {
  Camera,
  Check,
  Pause,
  Play,
  RotateCcw,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Undo2,
  Wifi,
} from 'lucide-react';
import { MEDIA_ASSETS } from '../data/caseStudyData';

const TOTAL_SECONDS = 30;

const CHAPTERS = [
  {
    id: 'upload',
    start: 0,
    end: 5,
    label: '1. Add photo',
    description: 'Seller snaps or picks one garment photo to start.',
  },
  {
    id: 'loading',
    start: 5,
    end: 10,
    label: '2. AI draft wait',
    description: 'Plain-language steps explain what the AI is generating.',
  },
  {
    id: 'review',
    start: 10,
    end: 17,
    label: '3. Editable review',
    description:
      'Seller checks title suffix, price, Hindi category & video style.',
  },
  {
    id: 'publish',
    start: 17,
    end: 21,
    label: '4. One-tap publish',
    description: 'Go live and share directly to WhatsApp or Instagram.',
  },
  {
    id: 'feed',
    start: 21,
    end: 30,
    label: '5. Buyer video feed',
    description:
      'Vertical scrolling with preload, Data Saver, visible price & Undo toast.',
  },
] as const;

const FEED_ITEMS = [
  {
    title: 'Mustard Embroidered Cotton Kurta',
    shop: 'Meera Textiles · Surat',
    price: '₹799',
    proof: '180+ bought · Replies in 12m',
    image: MEDIA_ASSETS.kurtaMustard,
  },
  {
    title: 'Teal Silk-Blend Saree with Zari Border',
    shop: 'Kaveri Weaves · Jaipur',
    price: '₹1,299',
    proof: '240+ bought · Replies in 15m',
    image: MEDIA_ASSETS.sareeTeal,
  },
  {
    title: 'Block-Print Cotton Co-ord Set',
    shop: 'Aangan Studio · Lucknow',
    price: '₹949',
    proof: '110+ bought · Replies in 20m',
    image: MEDIA_ASSETS.coordRose,
  },
];

export default function FlowRecordingPlayer() {
  const [time, setTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<1 | 1.5>(1);

  // Interactive controls inside the simulated phone
  const [videoStyle, setVideoStyle] = useState<'Minimal' | 'Bold' | 'Playful'>(
    'Minimal',
  );
  const [simpleLang, setSimpleLang] = useState(false);
  const [dataSaver, setDataSaver] = useState(false);
  const [showUndo, setShowUndo] = useState(false);
  const [manualFeedIndex, setManualFeedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setTime((prev) => {
        const next = prev + 0.1 * speed;
        if (next >= TOTAL_SECONDS) {
          setIsPlaying(false);
          return TOTAL_SECONDS;
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [isPlaying, speed]);

  // Clear undo override when leaving feed chapter
  const activeChapter =
    CHAPTERS.find((c) => time >= c.start && time < c.end) ??
    CHAPTERS[CHAPTERS.length - 1];

  const autoFeedIdx =
    time < 24 ? 0 : time < 27 ? 1 : 2;
  const displayedFeedIdx =
    manualFeedIndex !== null && !isPlaying ? manualFeedIndex : autoFeedIdx;
  const currentProduct = FEED_ITEMS[displayedFeedIdx];

  const formatClock = (sec: number) => {
    const whole = Math.floor(sec);
    return `0:${whole < 10 ? '0' : ''}${whole}`;
  };

  const handleTogglePlay = () => {
    setManualFeedIndex(null);
    if (time >= TOTAL_SECONDS) {
      setTime(0);
    }
    setIsPlaying((p) => !p);
  };

  const jumpTo = (sec: number) => {
    setTime(sec);
    setManualFeedIndex(null);
    if (sec < 21) setShowUndo(false);
  };

  const loadingStage = time < 6.7 ? 1 : time < 8.4 ? 2 : 3;

  return (
    <section
      id="flow"
      className="py-20 lg:py-28 border-t border-line scroll-mt-20"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="max-w-3xl mb-12">
          <p className="text-[13px] font-medium text-ink-muted mb-3">
            08. Interactive 30-second flow recording
          </p>
          <h2 className="font-display text-3xl lg:text-[40px] leading-[1.15] tracking-tight text-ink mb-4">
            Watch the full listing-to-discovery flow in 30 seconds
          </h2>
          <p className="text-[15px] leading-[1.68] text-ink-secondary max-w-[66ch]">
            A playable walkthrough of the redesigned seller flow and buyer
            vertical video feed. Press Play to watch end-to-end, jump between
            chapters, or pause and tap controls right inside the device.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Phone Viewport */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[320px] bg-[#161513] rounded-[36px] p-3 shadow-lg border border-black/20">
              <div className="relative bg-surface rounded-[26px] overflow-hidden h-[560px] flex flex-col">
                {/* Tiny status bar */}
                <div
                  className={`h-8 px-5 flex items-center justify-between text-[11px] font-mono shrink-0 ${
                    activeChapter.id === 'feed'
                      ? 'bg-black/90 text-white/85'
                      : 'bg-surface text-ink-muted border-b border-line/60'
                  }`}
                >
                  <span>9:41</span>
                  <span className="tabular-nums">
                    {formatClock(time)} / 0:30
                  </span>
                </div>

                {/* Screen body */}
                <div className="flex-1 relative overflow-hidden">
                  {/* CHAPTER 1: UPLOAD */}
                  {activeChapter.id === 'upload' && (
                    <div className="p-4 h-full flex flex-col justify-between bg-canvas">
                      <div>
                        <p className="text-[11px] font-mono text-ink-muted mb-1">
                          Step 1 of 3
                        </p>
                        <h3 className="font-display text-[22px] leading-tight text-ink mb-4">
                          Add a product photo
                        </h3>

                        <div className="rounded-2xl overflow-hidden border border-line bg-surface-muted h-[290px] relative mb-4">
                          <img
                            src={MEDIA_ASSETS.kurtaMustard}
                            alt="Selected mustard embroidered kurta ready for AI listing"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top"
                          />
                          <div className="absolute bottom-3 left-3 right-3 px-3 py-2 rounded-lg bg-black/70 text-white text-[11.5px] flex items-center gap-2">
                            <Camera className="w-3.5 h-3.5 shrink-0" />
                            <span>Photo captured · Ready for AI draft</span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => jumpTo(5)}
                        className="w-full py-3 rounded-xl bg-accent hover:bg-accent-hover text-white text-[13px] font-semibold cursor-pointer"
                      >
                        Generate listing &amp; 15s video
                      </button>
                    </div>
                  )}

                  {/* CHAPTER 2: LOADING */}
                  {activeChapter.id === 'loading' && (
                    <div className="p-5 h-full flex flex-col justify-center bg-canvas">
                      <div className="w-12 h-12 rounded-2xl bg-surface border border-line flex items-center justify-center text-accent mb-5">
                        <Sparkles className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <p className="text-[11px] font-mono text-ink-muted mb-1">
                        Preparing your review draft
                      </p>
                      <h3 className="font-display text-[22px] leading-tight text-ink mb-6">
                        Working on your kurta listing…
                      </h3>

                      <div className="space-y-4 text-[13px]">
                        <div className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[11px] shrink-0 ${
                              loadingStage >= 1
                                ? 'bg-verified text-white'
                                : 'bg-surface-muted text-ink-muted'
                            }`}
                          >
                            <Check className="w-3 h-3" />
                          </span>
                          <div>
                            <p className="font-medium text-ink">
                              Reading photo &amp; fabric cues
                            </p>
                            <p className="text-[11.5px] text-ink-muted">
                              Identified mustard cotton, mirror work
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[11px] shrink-0 ${
                              loadingStage >= 2
                                ? 'bg-verified text-white'
                                : 'bg-surface-muted text-ink-muted'
                            }`}
                          >
                            {loadingStage >= 2 ? (
                              <Check className="w-3 h-3" />
                            ) : (
                              '2'
                            )}
                          </span>
                          <div>
                            <p
                              className={`font-medium ${
                                loadingStage >= 2
                                  ? 'text-ink'
                                  : 'text-ink-muted'
                              }`}
                            >
                              Drafting title, Hindi category &amp; price range
                            </p>
                            <p className="text-[11.5px] text-ink-muted">
                              Suggested ₹720–₹890 based on similar items
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[11px] shrink-0 ${
                              loadingStage >= 3
                                ? 'bg-accent text-white'
                                : 'bg-surface-muted text-ink-muted'
                            }`}
                          >
                            3
                          </span>
                          <div>
                            <p
                              className={`font-medium ${
                                loadingStage >= 3
                                  ? 'text-ink'
                                  : 'text-ink-muted'
                              }`}
                            >
                              Building 15-second video preview
                            </p>
                            <p className="text-[11.5px] text-ink-muted">
                              Nothing publishes until you approve
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* CHAPTER 3: REVIEW */}
                  {activeChapter.id === 'review' && (
                    <div className="p-4 h-full flex flex-col justify-between bg-canvas overflow-y-auto">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-mono text-ink-muted">
                            Step 2 of 3 · Review
                          </span>
                          <span className="text-[11px] font-medium text-verified">
                            Editable
                          </span>
                        </div>

                        <div className="relative h-36 rounded-xl overflow-hidden bg-surface-muted">
                          <img
                            src={MEDIA_ASSETS.kurtaMustard}
                            alt="Previewing the generated video style"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                          <span className="absolute bottom-2 left-2.5 text-[11px] font-medium text-white">
                            Style: {videoStyle}
                          </span>
                        </div>

                        <div className="flex gap-1 p-1 bg-surface-muted rounded-lg">
                          {(['Minimal', 'Bold', 'Playful'] as const).map(
                            (style) => (
                              <button
                                key={style}
                                type="button"
                                onClick={() => setVideoStyle(style)}
                                className={`flex-1 py-1 text-[11px] font-medium rounded-md cursor-pointer ${
                                  videoStyle === style
                                    ? 'bg-surface text-ink shadow-xs'
                                    : 'text-ink-secondary'
                                }`}
                              >
                                {style}
                              </button>
                            ),
                          )}
                        </div>

                        <div className="p-2.5 rounded-lg bg-surface border border-line text-[12px]">
                          <p className="text-[10px] text-ink-muted mb-0.5">
                            Title + shop suffix
                          </p>
                          <p className="font-medium text-ink leading-snug">
                            Mustard Cotton Kurta | Meera Textiles
                          </p>
                        </div>

                        <div className="p-2.5 rounded-lg bg-surface border border-line text-[11.5px]">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] text-ink-muted">
                              Description
                            </span>
                            <button
                              type="button"
                              onClick={() => setSimpleLang((s) => !s)}
                              className="text-[10.5px] font-semibold text-accent cursor-pointer"
                            >
                              {simpleLang ? 'Standard' : 'Simpler language'}
                            </button>
                          </div>
                          <p className="text-ink-secondary leading-snug">
                            {simpleLang
                              ? 'Soft mustard cotton kurta with light mirror work. Daily & festive wear.'
                              : 'Breathable cotton kurta featuring yoke mirror-work embroidery for festive and everyday wear.'}
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-[11.5px]">
                          <div className="p-2 rounded-lg bg-surface border border-line">
                            <span className="block text-[10px] text-ink-muted">
                              Category
                            </span>
                            <span className="font-medium text-ink">
                              Kurta · कुर्ता
                            </span>
                          </div>
                          <div className="p-2 rounded-lg bg-surface border border-line">
                            <span className="block text-[10px] text-ink-muted">
                              Your price
                            </span>
                            <span className="font-mono font-semibold text-ink tabular-nums">
                              ₹799
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => jumpTo(17)}
                        className="mt-3 w-full py-2.5 rounded-xl bg-ink text-white text-[12.5px] font-semibold cursor-pointer"
                      >
                        Approve &amp; publish
                      </button>
                    </div>
                  )}

                  {/* CHAPTER 4: PUBLISH */}
                  {activeChapter.id === 'publish' && (
                    <div className="p-5 h-full flex flex-col items-center justify-center text-center bg-canvas">
                      <div className="w-12 h-12 rounded-full bg-verified-soft text-verified flex items-center justify-center mb-4">
                        <Check className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <p className="text-[11px] font-mono text-verified mb-1">
                        Step 3 of 3 · Live
                      </p>
                      <h3 className="font-display text-[23px] leading-tight text-ink mb-2">
                        Published in ~90 seconds
                      </h3>
                      <p className="text-[12.5px] text-ink-secondary leading-[1.55] mb-6 max-w-[26ch]">
                        Your 15-second video listing is now visible in the buyer
                        feed. Share directly where your customers chat.
                      </p>

                      <div className="w-full space-y-2.5">
                        <button
                          type="button"
                          onClick={() => jumpTo(21)}
                          className="w-full py-2.5 px-4 rounded-xl bg-ink text-white text-[12.5px] font-medium flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <Share2 className="w-4 h-4" />
                          <span>Share to WhatsApp</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => jumpTo(21)}
                          className="w-full py-2.5 px-4 rounded-xl bg-surface border border-line text-ink text-[12.5px] font-medium cursor-pointer"
                        >
                          Preview in buyer video feed
                        </button>
                      </div>
                    </div>
                  )}

                  {/* CHAPTER 5: BUYER VERTICAL VIDEO FEED */}
                  {activeChapter.id === 'feed' && (
                    <div className="h-full relative bg-[#121110]">
                      <img
                        src={currentProduct.image}
                        alt={currentProduct.title}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover object-top transition-opacity duration-300 ${
                          dataSaver ? 'brightness-95 saturate-90' : ''
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/40" />

                      {/* Preload indicator & Data Saver */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-white text-[10.5px]">
                        <span className="font-mono">
                          {dataSaver
                            ? 'Data Saver · Lite'
                            : 'Preloaded 3/3 videos'}
                        </span>
                        <button
                          type="button"
                          onClick={() => setDataSaver((d) => !d)}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-black/50 text-white cursor-pointer"
                        >
                          <Wifi className="w-3 h-3" />
                          <span>{dataSaver ? 'HD' : 'Data Saver'}</span>
                        </button>
                      </div>

                      {/* Feed item quick switcher */}
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col gap-2">
                        {FEED_ITEMS.map((item, idx) => (
                          <button
                            key={item.title}
                            type="button"
                            aria-label={`Jump to video ${idx + 1}: ${item.title}`}
                            onClick={() => {
                              setIsPlaying(false);
                              setManualFeedIndex(idx);
                            }}
                            className={`w-2 rounded-full transition-all cursor-pointer ${
                              displayedFeedIdx === idx
                                ? 'h-6 bg-white'
                                : 'h-2 bg-white/45 hover:bg-white/75'
                            }`}
                          />
                        ))}
                      </div>

                      {/* Bottom overlay */}
                      <div className="absolute bottom-4 left-3.5 right-3.5 text-white">
                        <div className="flex items-center gap-1.5 text-[11px] text-white/90 mb-1">
                          <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                          <span>{currentProduct.shop}</span>
                        </div>
                        <p className="text-[14px] font-semibold leading-snug mb-1">
                          {currentProduct.title}
                        </p>
                        <p className="text-[11px] text-white/80 mb-3">
                          {currentProduct.proof}
                        </p>

                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[20px] font-medium tabular-nums">
                            {currentProduct.price}
                          </span>
                          <button
                            type="button"
                            onClick={() => setShowUndo(true)}
                            className="px-4 py-2 rounded-lg bg-accent hover:bg-accent-hover text-white text-[12px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Add to Cart</span>
                          </button>
                        </div>

                        {showUndo && (
                          <div className="mt-2.5 px-3 py-2 rounded-lg bg-white text-ink text-[11.5px] flex items-center justify-between">
                            <span>Added to cart</span>
                            <button
                              type="button"
                              onClick={() => setShowUndo(false)}
                              className="inline-flex items-center gap-1 font-semibold text-accent cursor-pointer"
                            >
                              <Undo2 className="w-3.5 h-3.5" />
                              Undo
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Controls & Chapter List */}
          <div className="lg:col-span-7 space-y-6">
            {/* Transport Bar */}
            <div className="p-6 rounded-2xl bg-surface border border-line space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="px-5 py-2.5 rounded-lg bg-ink hover:bg-black text-white text-[13.5px] font-medium inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-4 h-4" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" aria-hidden="true" />
                        <span>
                          {time >= TOTAL_SECONDS ? 'Replay' : 'Play 30s flow'}
                        </span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      jumpTo(0);
                    }}
                    className="p-2.5 rounded-lg border border-line text-ink-secondary hover:text-ink hover:border-line-strong cursor-pointer"
                    aria-label="Reset walkthrough to start"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono text-[13px] text-ink tabular-nums">
                    {formatClock(time)} / 0:30
                  </span>
                  <button
                    type="button"
                    onClick={() => setSpeed((s) => (s === 1 ? 1.5 : 1))}
                    className="px-2.5 py-1.5 rounded-md border border-line text-[12px] font-mono text-ink-secondary hover:text-ink cursor-pointer"
                  >
                    {speed}×
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="flow-scrubber" className="sr-only">
                  Scrub 30-second flow timeline
                </label>
                <input
                  id="flow-scrubber"
                  type="range"
                  min={0}
                  max={TOTAL_SECONDS}
                  step={0.1}
                  value={time}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setManualFeedIndex(null);
                    setTime(parseFloat(e.target.value));
                  }}
                  className="timeline-scrubber w-full"
                />
              </div>

              <div className="text-[13px] text-ink-secondary flex items-center justify-between gap-2">
                <span>
                  Now showing:{' '}
                  <strong className="text-ink font-medium">
                    {activeChapter.label}
                  </strong>{' '}
                  — {activeChapter.description}
                </span>
              </div>
            </div>

            {/* Chapter Navigation */}
            <div className="divide-y divide-line border-t border-b border-line">
              {CHAPTERS.map((chapter) => {
                const isCurrent = activeChapter.id === chapter.id;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      jumpTo(chapter.start);
                    }}
                    className={`w-full py-4 px-3 text-left flex items-start justify-between gap-4 transition-colors cursor-pointer ${
                      isCurrent ? 'bg-surface' : 'hover:bg-surface/60'
                    }`}
                  >
                    <div>
                      <p
                        className={`text-[14.5px] font-semibold mb-0.5 ${
                          isCurrent ? 'text-accent' : 'text-ink'
                        }`}
                      >
                        {chapter.label}
                      </p>
                      <p className="text-[13.5px] text-ink-secondary">
                        {chapter.description}
                      </p>
                    </div>
                    <span className="font-mono text-[12px] text-ink-muted tabular-nums shrink-0 pt-0.5">
                      {formatClock(chapter.start)}–{formatClock(chapter.end)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
