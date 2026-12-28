export const MEDIA_ASSETS = {
  heroShop: '/src/assets/images/hero_showcase_apparel_1798491517725.jpg',
  kurtaMustard: '/src/assets/images/product_kurta_mustard_1798491517130.jpg',
  sareeTeal: '/src/assets/images/product_saree_teal_1798491517840.jpg',
  coordRose: '/src/assets/images/product_coord_rose_1798491517615.jpg',
} as const;

export const HERO_METRICS = [
  {
    id: 'steps',
    value: '7 → 3',
    label: 'Listing steps',
    note: 'Exact flow reduction',
    status: 'verified' as const,
  },
  {
    id: 'time',
    value: '~90 sec',
    label: 'Listing time',
    note: 'Down from 8–10 min (approx.)',
    status: 'approximate' as const,
  },
  {
    id: 'session',
    value: '~11 min',
    label: 'Avg. buyer session',
    note: 'Up from ~4 min in beta (approx.)',
    status: 'approximate' as const,
  },
  {
    id: 'views',
    value: '30–40',
    label: 'Products viewed / session',
    note: 'Up from 8–12 in beta (approx.)',
    status: 'approximate' as const,
  },
];

export type AffinityThemeId =
  | 'all'
  | 'blank_page'
  | 'ai_control'
  | 'language'
  | 'buyer_trust';

export interface AffinityNote {
  id: string;
  participant: string;
  city: string;
  segment: string;
  theme: Exclude<AffinityThemeId, 'all'>;
  content: string;
  sourceStatus: 'verbatim' | 'recorded_finding' | 'placeholder';
  isQuote?: boolean;
}

export const AFFINITY_THEMES: Array<{
  id: AffinityThemeId;
  label: string;
  countLabel: string;
  insight: string;
}> = [
  {
    id: 'all',
    label: 'All notes',
    countLabel: '12 seller interviews + buyer discovery',
    insight:
      'Findings synthesized from 3 weeks of research across Surat, Jaipur, and Lucknow (12 sellers), 5 old-app usability sessions, and competitor teardown (Meesho, Instagram Shopping, Flipkart Seller Hub, Amazon Seller Central).',
  },
  {
    id: 'blank_page',
    label: 'Blank-page friction',
    countLabel: '2 primary abandonment points',
    insight:
      'Sellers most often abandoned the 7-step manual form at category selection (50+ options) and the blank description field.',
  },
  {
    id: 'ai_control',
    label: 'AI trust & price control',
    countLabel: 'Strong seller condition',
    insight:
      'Sellers welcomed AI-drafted listings only if they could inspect and edit the output before publishing—and insisted on controlling price themselves.',
  },
  {
    id: 'language',
    label: 'Language comfort',
    countLabel: '8+ of 12 sellers',
    insight:
      'At least 8 of 12 interviewed sellers preferred typing in Hindi. Full Hindi UI was blocked by V1 backend limits, so language friction had to be solved within existing constraints.',
  },
  {
    id: 'buyer_trust',
    label: 'Discovery & fit',
    countLabel: 'Buyer & bandwidth insight',
    insight:
      'Still images failed to show how apparel looked in use. Buyers in tier-2 and tier-3 markets needed video context that worked reliably over slower connections.',
  },
];

export const AFFINITY_NOTES: AffinityNote[] = [
  {
    id: 'n1',
    participant: 'Apparel seller',
    city: 'Surat',
    segment: 'Verbatim quote · Recorded',
    theme: 'blank_page',
    content:
      '“Writing descriptions is the hardest part. I just copy-paste from other sellers.”',
    sourceStatus: 'verbatim',
    isQuote: true,
  },
  {
    id: 'n2',
    participant: 'Ethnic wear seller',
    city: 'Jaipur',
    segment: 'Verbatim quote · Recorded',
    theme: 'ai_control',
    content:
      '“If the app can suggest this, I will just edit it. I don’t want to start from zero.”',
    sourceStatus: 'verbatim',
    isQuote: true,
  },
  {
    id: 'n3',
    participant: 'Beta seller',
    city: 'Surat',
    segment: 'Post-test quote · Recorded',
    theme: 'ai_control',
    content: '“This is easier than posting on Instagram.”',
    sourceStatus: 'verbatim',
    isQuote: true,
  },
  {
    id: 'n4',
    participant: 'Synthesis · 5 usability sessions',
    city: 'Surat / Jaipur / Lucknow',
    segment: 'Observed abandonment · Recorded',
    theme: 'blank_page',
    content:
      'Sellers most often stalled or abandoned when choosing a category from 50+ ungrouped options.',
    sourceStatus: 'recorded_finding',
  },
  {
    id: 'n5',
    participant: 'Synthesis · 12 seller interviews',
    city: 'Surat / Jaipur / Lucknow',
    segment: 'Reported frequency · Recorded',
    theme: 'language',
    content:
      'At least 8 of 12 sellers said they would be more comfortable typing listing details in Hindi.',
    sourceStatus: 'recorded_finding',
  },
  {
    id: 'n6',
    participant: 'Synthesis · 12 seller interviews',
    city: 'Surat / Jaipur / Lucknow',
    segment: 'Behavioral condition · Recorded',
    theme: 'ai_control',
    content:
      'Sellers accepted AI help only when they could review and edit every field before going live, keeping final control over price.',
    sourceStatus: 'recorded_finding',
  },
  {
    id: 'n7',
    participant: 'Synthesis · Buyer & market discovery',
    city: 'Tier-2 & Tier-3 India',
    segment: 'Buyer need · Recorded',
    theme: 'buyer_trust',
    content:
      'Buyers wanted to see how garments draped and looked in use—static grid photos left too much doubt before purchase.',
    sourceStatus: 'recorded_finding',
  },
  {
    id: 'n8',
    participant: 'Synthesis · Context constraints',
    city: 'Tier-2 & Tier-3 India',
    segment: 'Network & literacy · Recorded',
    theme: 'buyer_trust',
    content:
      'Many users had limited digital experience and slow mobile connections, ruling out heavy unbuffered video or complex multi-tab editing.',
    sourceStatus: 'recorded_finding',
  },
  {
    id: 'n9',
    participant: 'Raw logs · S01–S04',
    city: 'Surat',
    segment: 'Template slot — add anonymized note',
    theme: 'blank_page',
    content:
      'Attach raw anonymized transcript snippets from Surat interviews showing exact phrasing on category hunting and copy-pasting.',
    sourceStatus: 'placeholder',
  },
  {
    id: 'n10',
    participant: 'Raw logs · S05–S08',
    city: 'Jaipur',
    segment: 'Template slot — add anonymized note',
    theme: 'language',
    content:
      'Attach raw anonymized notes from Jaipur interviews confirming Hinglish/Hindi keyboard usage and product term preferences.',
    sourceStatus: 'placeholder',
  },
  {
    id: 'n11',
    participant: 'Raw logs · S09–S12',
    city: 'Lucknow',
    segment: 'Template slot — add anonymized note',
    theme: 'ai_control',
    content:
      'Attach raw anonymized notes from Lucknow interviews capturing initial reactions to instant publish vs. editable review.',
    sourceStatus: 'placeholder',
  },
];

export interface FunnelStep {
  step: number;
  label: string;
  description: string;
  status: 'normal' | 'dropoff';
  frictionNote?: string;
}

export const OLD_LISTING_FUNNEL: FunnelStep[] = [
  {
    step: 1,
    label: 'Open seller upload',
    description: 'Tap “Add product” from dashboard.',
    status: 'normal',
  },
  {
    step: 2,
    label: 'Upload photos manually',
    description: 'Pick gallery images one by one with no video output.',
    status: 'normal',
  },
  {
    step: 3,
    label: 'Select category',
    description: 'Flat list of 50+ options with English-only labels.',
    status: 'dropoff',
    frictionNote:
      'Primary drop-off #1 — Sellers struggled to locate the right garment type in 50+ ungrouped options.',
  },
  {
    step: 4,
    label: 'Enter product title',
    description: 'Blank text field with no keyword guidance.',
    status: 'normal',
  },
  {
    step: 5,
    label: 'Write description',
    description: 'Blank multi-line text field requiring fabric, fit, and care copy.',
    status: 'dropoff',
    frictionNote:
      'Primary drop-off #2 — Most arduous step; sellers reported copy-pasting from other listings or quitting.',
  },
  {
    step: 6,
    label: 'Set price & inventory',
    description: 'Manual pricing without market guidance.',
    status: 'normal',
  },
  {
    step: 7,
    label: 'Confirm & publish',
    description: 'Total elapsed time: roughly 8–10 minutes per item.',
    status: 'normal',
  },
];

export interface EvidenceTrailItem {
  id: string;
  shortTitle: string;
  evidenceLabel: string;
  quoteOrObservation: string;
  insight: string;
  designChange: string;
  screenTitle: string;
  screenCaption: string;
  visualType: 'review' | 'category' | 'language' | 'feed' | 'loading';
}

export const EVIDENCE_TRAILS: EvidenceTrailItem[] = [
  {
    id: 'review',
    shortTitle: 'Editable review screen',
    evidenceLabel: 'Verbatim quote · Jaipur ethnic wear seller',
    quoteOrObservation:
      '“If the app can suggest this, I will just edit it. I don’t want to start from zero.” Plus unease when testing instant publish.',
    insight:
      'Speed without control erodes trust. Sellers refused black-box publishing even when AI output was accurate—they needed to read and own the final price and copy.',
    designChange:
      'Replaced 7 manual steps (and rejected instant publish) with a 3-step Photo → Review → Publish flow where every AI-suggested field stays editable.',
    screenTitle: 'Step 2: AI Review Screen',
    screenCaption:
      'Title, description, category, price range, and a 15-second generated video appear pre-filled and editable before one-tap publish.',
    visualType: 'review',
  },
  {
    id: 'category',
    shortTitle: 'Scoped category fix',
    evidenceLabel: 'Old-flow abandonment · 50+ options',
    quoteOrObservation:
      'Sellers frequently abandoned the 50+ item category list. AI also risked mislabelling similar ethnic garments (e.g., kurta tagged as shirt).',
    insight:
      'When an AI guess is wrong, kicking sellers back into a 50-item list destroys the time saved. Error recovery has to feel lighter than the original mistake.',
    designChange:
      'Added a “Wrong category” action that opens only 8–10 closely related choices with familiar Hindi terms—and feeds corrections back to improve the model.',
    screenTitle: 'Recovery: Related Category Picker',
    screenCaption:
      'Kurta flagged as Shirt? One tap surfaces 8–10 nearby options instead of restarting the full taxonomy.',
    visualType: 'category',
  },
  {
    id: 'language',
    shortTitle: 'Language within V1 limits',
    evidenceLabel: 'Interview finding · 8+ of 12 sellers',
    quoteOrObservation:
      'At least 8 of 12 sellers preferred typing in Hindi, while backend constraints ruled out full Hindi UI localization in V1.',
    insight:
      'Waiting for full localization would delay relief for sellers writing daily descriptions in a second language.',
    designChange:
      'Paired three pragmatic V1 supports: a “Simpler language” rewrite button for AI descriptions, native device keyboard language support, and familiar Hindi terms inside category names.',
    screenTitle: 'Input Support: Simpler Language & Hindi Terms',
    screenCaption:
      'Reduced reading and typing effort immediately without blocking V1 on backend translation work.',
    visualType: 'language',
  },
  {
    id: 'feed',
    shortTitle: 'Low-bandwidth video feed',
    evidenceLabel: 'Buyer need · Static photo limitation',
    quoteOrObservation:
      'Buyers couldn’t judge drape, fabric, or fit from still photos—yet many shopped on slower tier-2/tier-3 mobile connections.',
    insight:
      'Video discovery only converts if playback starts fast, degrades gracefully on weak networks, and keeps purchase actions inside thumb reach.',
    designChange:
      'Built a vertical video feed with 3-video preloading, a crisp thumbnail while buffering, a Data Saver toggle, always-visible price, and thumb-reachable Add to Cart with an Undo toast.',
    screenTitle: 'Buyer View: Vertical Video Feed',
    screenCaption:
      'Familiar vertical scrolling with trust signals (purchase count, response time, verification badge) instead of comments.',
    visualType: 'feed',
  },
  {
    id: 'loading',
    shortTitle: 'Step-by-step AI wait',
    evidenceLabel: 'Usability test finding · 5 sellers, Surat',
    quoteOrObservation:
      'During prototype testing, sellers did not understand why the screen paused while the AI drafted fields and video.',
    insight:
      'An opaque spinner feels like a frozen upload on slower connections, tempting sellers to close the app mid-generation.',
    designChange:
      'Replaced the generic spinner with clear step-by-step loading messages explaining what the AI is generating in plain language.',
    screenTitle: 'Processing: Transparent AI Wait',
    screenCaption:
      'Visible progress cues turn an uncertain pause into understandable work in progress.',
    visualType: 'loading',
  },
];

export interface BeforeAfterItem {
  id: 'price' | 'undo' | 'category' | 'title';
  title: string;
  testingObservation: string;
  beforeSummary: string;
  afterSummary: string;
  reason: string;
}

export const BEFORE_AFTER_ITEMS: BeforeAfterItem[] = [
  {
    id: 'price',
    title: 'Price visibility in video feed',
    testingObservation:
      'Observed in beta feedback: Buyers wanted to know the price immediately without tapping into the details overlay.',
    beforeSummary:
      'Price tucked inside the product details sheet, adding friction to every quick browse decision.',
    afterSummary:
      'Price stays permanently visible on the video card alongside a thumb-reachable Add to Cart button.',
    reason:
      'Value-conscious shoppers qualify items on price first; surfacing it prevents dead-end taps and protects purchase intent.',
  },
  {
    id: 'undo',
    title: 'Accidental Add to Cart & Undo toast',
    testingObservation:
      'Observed in testing: Shoppers accidentally triggered Add to Cart while scrolling vertically with one thumb.',
    beforeSummary:
      'Single tap silently added the item with no quick reversal, forcing a detour to the cart to remove mistakes.',
    afterSummary:
      'Lightweight Undo toast appears directly above the bottom edge for instant, single-tap reversal.',
    reason:
      'Keeps the button reachable by thumb without penalizing casual scrolling errors.',
  },
  {
    id: 'category',
    title: 'Category selection & error recovery',
    testingObservation:
      'Observed in old-app sessions & prototyping: Sellers abandoned 50+ flat categories and needed fast fixes when AI mislabelled items.',
    beforeSummary:
      'Long flat list of 50+ English-only categories that forced manual scanning from zero.',
    afterSummary:
      'AI pre-selects a category with Hindi terms; tapping “Wrong category” opens only 8–10 closely related choices and sends feedback to the model.',
    reason:
      'Turns a high-abandonment hurdle into a quick confirmation step that also trains the classifier.',
  },
  {
    id: 'title',
    title: 'Shop identity & AI wait state',
    testingObservation:
      'Observed in Surat prototype sessions: Sellers wanted their shop name inside titles and felt confused during AI generation waits.',
    beforeSummary:
      'Generic AI title with no branding option, preceded by an unexplained waiting state.',
    afterSummary:
      'Custom title suffix saves the shop name, paired with step-by-step loading messages while AI prepares the listing.',
    reason:
      'Builds seller ownership and reduces abandonment during model latency on slow connections.',
  },
];

export interface PrototypeFinding {
  heard: string;
  changed: string;
  scope: 'Listing prototype (5 Surat sellers)' | 'Beta test (200 users)';
  release: 'V1 Shipped' | 'V1.1 Added';
}

export const PROTOTYPE_FINDINGS: PrototypeFinding[] = [
  {
    heard: 'Sellers wanted their shop name in product titles',
    changed: 'Added a custom title suffix sellers can include automatically',
    scope: 'Listing prototype (5 Surat sellers)',
    release: 'V1 Shipped',
  },
  {
    heard: 'The default video template felt too corporate',
    changed: 'Offered Minimal, Bold, and Playful template styles',
    scope: 'Listing prototype (5 Surat sellers)',
    release: 'V1 Shipped',
  },
  {
    heard: 'Sellers did not understand why the AI step was waiting',
    changed: 'Added plain-language, step-by-step loading messages',
    scope: 'Listing prototype (5 Surat sellers)',
    release: 'V1 Shipped',
  },
  {
    heard: 'Buyers wanted to see the price without tapping into details',
    changed: 'Made price permanently visible on the video feed',
    scope: 'Beta test (200 users)',
    release: 'V1 Shipped',
  },
  {
    heard: 'Accidental Add to Cart taps while scrolling',
    changed: 'Added an inline Undo toast immediately after adding',
    scope: 'Beta test (200 users)',
    release: 'V1 Shipped',
  },
  {
    heard: 'Buyers wanted to narrow the feed by category',
    changed: 'Added category filter chips in V1.1',
    scope: 'Beta test (200 users)',
    release: 'V1.1 Added',
  },
];

export interface BetaMetricRow {
  measure: string;
  before: string;
  after: string;
  beforeNumeric: number;
  afterNumeric: number;
  maxNumeric: number;
  unit: string;
  accuracy: 'Exact (IA count)' | 'Approximate (internal analytics)';
  directionLabel: string;
}

export const BETA_METRICS: BetaMetricRow[] = [
  {
    measure: 'Listing steps',
    before: '7 steps',
    after: '3 steps',
    beforeNumeric: 7,
    afterNumeric: 3,
    maxNumeric: 7,
    unit: 'steps',
    accuracy: 'Exact (IA count)',
    directionLabel: '4 fewer steps',
  },
  {
    measure: 'Listing time',
    before: '8–10 min',
    after: '~90 sec',
    beforeNumeric: 9,
    afterNumeric: 1.5,
    maxNumeric: 10,
    unit: 'min (midpoint shown)',
    accuracy: 'Approximate (internal analytics)',
    directionLabel: '~80–85% faster',
  },
  {
    measure: 'Session length (beta)',
    before: '~4 min',
    after: '~11 min',
    beforeNumeric: 4,
    afterNumeric: 11,
    maxNumeric: 12,
    unit: 'min',
    accuracy: 'Approximate (internal analytics)',
    directionLabel: '~2.7× longer',
  },
  {
    measure: 'Products viewed / session (beta)',
    before: '8–12 items',
    after: '30–40 items',
    beforeNumeric: 10,
    afterNumeric: 35,
    maxNumeric: 40,
    unit: 'items (midpoint shown)',
    accuracy: 'Approximate (internal analytics)',
    directionLabel: '~3–3.5× more',
  },
];

export interface RejectedOption {
  id: string;
  option: string;
  exploredFor: string;
  whyDropped: string;
  whatShippedInstead: string;
}

export const REJECTED_OPTIONS: RejectedOption[] = [
  {
    id: 'instant-publish',
    option: 'Instant publish (full automation)',
    exploredFor: 'Fastest possible photo-to-live listing flow',
    whyDropped:
      'Sellers grew uneasy even when AI output was accurate. They wanted to inspect copy and keep direct control over price before a product went public.',
    whatShippedInstead:
      'AI-assisted review screen: every field comes pre-filled, editable, and explicitly approved with one tap.',
  },
  {
    id: 'comments',
    option: 'Comment section on product videos',
    exploredFor: 'Social proof inspired by vertical video apps',
    whyDropped:
      'User comments on a value-commerce marketplace would have required heavy moderation overhead that did not fit launch capacity or risk.',
    whatShippedInstead:
      'Structured trust signals right on the feed: purchase counts, seller response time, and verification badges.',
  },
  {
    id: 'full-hindi',
    option: 'Full Hindi interface in V1',
    exploredFor: 'Addressing the 8+ of 12 sellers who preferred Hindi typing',
    whyDropped:
      'Out of scope for V1 because of backend localization limits—attempting a partial UI swap would have broken consistency.',
    whatShippedInstead:
      '“Simpler language” option for AI descriptions, native device keyboard language support, and familiar Hindi terms inside category names.',
  },
];

export const REFLECTIONS = [
  {
    title: 'Explain the AI during onboarding',
    detail:
      'Some early users distrusted generated output because they did not understand how the suggestions worked. A brief visual primer before the first upload would reduce hesitation.',
  },
  {
    title: 'Test video template variety earlier',
    detail:
      'Minimal, Bold, and Playful styles solved the initial “too corporate” complaint, but sellers later asked for festival and new-arrival styles tied to seasonal demand.',
  },
  {
    title: 'Ship seller view analytics in V1',
    detail:
      'Once publishing got easier, sellers wanted immediate feedback on which video listings attracted views so they could decide what to promote next.',
  },
];

export const FILTERING_AUDIT = {
  trimmed: [
    'Removed all draft placeholder brackets ([Add visual: ...]) and replaced them with interactive artifacts and playable walkthroughs.',
    'Condensed repetitive phrasing across Summary, Context, and Final Design so a hiring manager can scan the core arc in under 2 minutes.',
    'Separated verified facts from approximate internal figures instead of blending them into unlabelled headline claims.',
  ],
  flaggedBeforeSending: [
    'Raw interview notes (S01–S12): Only 3 verbatim quotes and 4 synthesized findings appeared in the PDF. Swap in your anonymized raw transcripts before final interview submission.',
    'Exact old-flow drop-off counts: Add how many of the 5 testers hesitated or quit at Step 3 (category) and Step 5 (description).',
    'Prototype task completion rate: Add the exact X/5 completion count and time-on-task recorded during the 5 Surat sessions.',
    'Screen recording backup: This site includes an interactive 30-second playable walkthrough. Record an actual screen capture of your original Figma prototype if you also want a downloadable MP4.',
  ],
};
