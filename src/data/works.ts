export type WorkCategory =
  | 'Brand Character'
  | 'Episodic Film'
  | 'Campaign Loops'
  | 'Interactive Companion';

export interface WorkSpec {
  label: string;
  value: string;
}

export interface WorkItem {
  id: string;
  slug: string;
  title: string;
  client: string;
  year: string;
  category: WorkCategory;
  imageSrc: string;
  imageAlt: string;
  summary: string;
  brief: string;
  craftNote: string;
  duration: string;
  specs: WorkSpec[];
  deliverables: string[];
  suggestedBriefDeliverables: string[];
  outcomes: string[];
}

export const workCategories: Array<'All' | WorkCategory> = [
  'All',
  'Brand Character',
  'Episodic Film',
  'Campaign Loops',
  'Interactive Companion',
];

export const worksData: WorkItem[] = [
  {
    id: 'signal-booth',
    slug: 'pip-and-the-signal-booth',
    title: 'Pip & The Signal Booth',
    client: 'Marrow Audio',
    year: '2026',
    category: 'Brand Character',
    imageSrc: '/media/work-signal-booth.webp',
    imageAlt:
      'Needle-felted studio character in an olive collared shirt leaning out of a miniature crimson broadcast booth with a brass microphone',
    summary:
      'Interactive pointer-scrubbed flagship mascot and miniature crimson radio booth built for an independent acoustic hardware launch.',
    brief:
      'Marrow Audio wanted their homepage hero to feel warm and handmade rather than clinical hardware renders. We designed Pip, a curious wool-felt sound engineer whose gaze tracks desktop cursor sweeps and mobile thumb swipes across a 97-frame arc.',
    craftNote:
      'Groomed with three layered merino passes—dense matte base felt, hand-clumped curls, and translucent stray rim fibers that catch the ruby cyclorama light.',
    duration: '6 weeks',
    specs: [
      { label: 'Wool Blend', value: '3-layer merino + olive knit' },
      { label: 'Scrub Precision', value: '24 fps · keyframe every 4 frames' },
      { label: 'Hero Weight', value: '3.7 MB H.264 faststart + 68 KB WebP' },
      { label: 'Lighting Rig', value: 'Crimson velvet sweep + soft tungsten key' },
    ],
    deliverables: [
      '1920×1080 faststart interactive head-turn master',
      'Matched WebP hero poster & reduced-motion still',
      '12-expression launch sticker & packaging library',
      '4K tabletop broadcast booth key visuals',
    ],
    suggestedBriefDeliverables: [
      'Interactive Hero Scrub Loop',
      'Original 3D Brand Character',
      'Web Engineering Handoff',
    ],
    outcomes: [
      '4.2× longer hero dwell time during product reveal week',
      'Sub-120ms first paint via matched WebP poster preload',
      'Zero frame drop across desktop Safari, Chrome, and mobile touch',
    ],
  },
  {
    id: 'looma-stories',
    slug: 'looma-sleep-stories',
    title: 'Looma: Sleep Stories',
    client: 'Kip & Co. Kids',
    year: '2026',
    category: 'Episodic Film',
    imageSrc: '/media/work-looma-stories.webp',
    imageAlt:
      'Sleepy cream-and-terracotta wool felt fox wearing a mustard knitted scarf resting on a felted crescent moon inside a crimson star diorama',
    summary:
      'Six bedtime vignette loops and miniature bedroom diorama sets starring Looma, a sleepy needle-felted crescent fox.',
    brief:
      'Kip & Co. needed a calm visual anchor for their screen-free audio storyteller app and retail gift boxes. We crafted a cozy felt diorama scaled like a real shoebox puppet theater with gentle 12fps breathing cycles.',
    craftNote:
      'Every knitted stitch on the mustard scarf was modeled from real yarn scans so macro depth-of-field shots preserve authentic fiber loops.',
    duration: '8 weeks',
    specs: [
      { label: 'Wool Blend', value: 'Unbleached roving + chunky ribbed knit' },
      { label: 'Motion Cadence', value: '24 fps stepped on twos (stop-motion feel)' },
      { label: 'Set Scale', value: '1:6 virtual miniature stage' },
      { label: 'Delivery Pack', value: '6 looping episodes + 18 print stills' },
    ],
    deliverables: [
      'Six 20-second seamless bedtime vignette loops',
      'Print-ready 6000px packaging hero renders',
      'Modular star & moon prop kit for seasonal releases',
      'Color-graded social cuts in 16:9 and 9:16',
    ],
    suggestedBriefDeliverables: [
      'Original 3D Brand Character',
      'Campaign Short Film (15–30s)',
      '4K Packaging & Poster Stills',
    ],
    outcomes: [
      'Adopted across retail boxes, onboarding screens, and story cards',
      'Consistent lighting rig cut seasonal episode turnaround by 45%',
      'Featured in three independent animation craft roundups',
    ],
  },
  {
    id: 'bramble-apothecary',
    slug: 'bramble-botanicals',
    title: 'Bramble Botanicals',
    client: 'Bramble Apothecary',
    year: '2025',
    category: 'Campaign Loops',
    imageSrc: '/media/work-bramble-apothecary.webp',
    imageAlt:
      'Miniature wool-felt badger botanist in a forest-green linen apron holding an amber glass apothecary bottle beside felted eucalyptus and crimson berries',
    summary:
      'Tactile seasonal campaign vignettes pairing real amber-glass refraction against needle-felted botanical characters.',
    brief:
      'To stand apart from minimalist white skincare photography, Bramble commissioned a miniature badger apothecary tending felted eucalyptus sprigs and crimson winter berries in short looping storefront vignettes.',
    craftNote:
      'Combining glossy amber glass with fuzzy matte wool created instant material contrast; subtle linen weave on the apron anchors the macro camera scale.',
    duration: '5 weeks',
    specs: [
      { label: 'Wool Blend', value: 'Bristled silver-grey felt + woven linen' },
      { label: 'Optical Style', value: '85mm macro lens · f/2.8 shallow focus' },
      { label: 'Loop Length', value: 'Four 10-second seamless storefront loops' },
      { label: 'Backdrop', value: 'Oxblood cyclorama + cream felt plinth' },
    ],
    deliverables: [
      'Four 10s silent looping hero & product-page films',
      'Macro botanical still suite for email & print inserts',
      'Standalone character cutouts for gift tags',
      'Web-optimized MP4 and WebP delivery bundle',
    ],
    suggestedBriefDeliverables: [
      'Campaign Short Film (15–30s)',
      '4K Packaging & Poster Stills',
      'Expression & Pose Sticker Kit',
    ],
    outcomes: [
      '38% lift in seasonal gift-set page engagement',
      'Single miniature rig adapted cleanly across 4 product SKUs',
      'Reusable felt botanical prop library retained for spring launch',
    ],
  },
  {
    id: 'nori-commute',
    slug: 'noris-commute',
    title: "Nori's Commute",
    client: 'Tideway Transit',
    year: '2025',
    category: 'Interactive Companion',
    imageSrc: '/media/work-nori-commute.webp',
    imageAlt:
      'Cheerful olive-green wool felt frog commuter wearing a slate-blue felt coat and red satchel holding a miniature brass transit pass against a warm crimson backdrop',
    summary:
      'Expressive transit companion character, micro-reaction loops, and onboarding pose kit for a city ferry & rail pass.',
    brief:
      'Tideway Transit wanted friendly guidance across ticket top-ups, route alerts, and delay states without generic flat vector cartoons. We created Nori—a buttoned-up felt commuter frog with brass-button wardrobe details and unmistakable silhouettes.',
    craftNote:
      'Tuned eye speculars and brow tilt angles so Nori reads warmly even on small 390px mobile screens and low-brightness commuter displays.',
    duration: '5 weeks',
    specs: [
      { label: 'Wool Blend', value: 'Moss felt + tailored slate wool coat' },
      { label: 'Reaction Kit', value: '16 micro-loops (1.5s–3s each)' },
      { label: 'Accessibility', value: 'Reduced-motion still paired to every loop' },
      { label: 'File Budget', value: 'Under 450 KB per mobile reaction loop' },
    ],
    deliverables: [
      'Full rigged character master with coat & satchel props',
      '16 UI state loops (welcome, boarding, all clear, reroute)',
      'High-contrast mobile poster fallbacks in WebP',
      'Brand character motion & tone handbook',
    ],
    suggestedBriefDeliverables: [
      'Interactive Hero Scrub Loop',
      'Expression & Pose Sticker Kit',
      'Web Engineering Handoff',
    ],
    outcomes: [
      'Deployed across web pass purchase, kiosks, and station posters',
      'Every animated state ships with a crisp reduced-motion still',
      'Cut support confusion on multi-leg ferry transfers by 27%',
    ],
  },
];
