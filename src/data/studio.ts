export interface StudioStat {
  value: string;
  label: string;
  detail: string;
}

export interface StudioCapability {
  id: string;
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface ProcessStage {
  step: string;
  title: string;
  duration: string;
  headline: string;
  description: string;
  clientInputs: string[];
  studioOutputs: string[];
}

export interface StudioOpening {
  id: string;
  role: string;
  type: string;
  location: string;
  summary: string;
  focus: string[];
}

export const studioStats: StudioStat[] = [
  {
    value: '24 fps',
    label: 'Stop-motion cadence',
    detail: 'Stepped twos and smooth ones authored with physical fiber jitter.',
  },
  {
    value: '4-frame',
    label: 'Web scrub keyframes',
    detail: 'Faststart H.264 masters tuned for instant pointer & touch head-turns.',
  },
  {
    value: '3–8 wks',
    label: 'Typical character sprint',
    detail: 'From initial silhouette sketches to broadcast stills and web-ready rigs.',
  },
  {
    value: '100%',
    label: 'Bespoke wool shaders',
    detail: 'Custom merino, brushed fleece, and hand-stitched cloth grooms per character.',
  },
];

export const studioCapabilities: StudioCapability[] = [
  {
    id: 'character-worlds',
    index: '01',
    title: 'Brand Characters & Archetypes',
    summary:
      'Original mascots with unmistakable silhouettes, expressive gaze geometry, and wardrobe details that scale from tiny favicons to billboard posters.',
    deliverables: [
      'Character turnarounds & proportion guides',
      '12-pose expression & mood sheet',
      'Color swatch & wool dye palette',
    ],
  },
  {
    id: 'groom-lookdev',
    index: '02',
    title: 'Needle-Felt Groom & Lookdev',
    summary:
      'Micro-fiber fuzz, soft subsurface scatter, and stitched fabric collars lit like a physical tabletop miniature rather than glossy plastic CG.',
    deliverables: [
      'Procedural merino & knit shaders',
      'Three-point cyclorama lighting rigs',
      '4K hero stills & WebP posters',
    ],
  },
  {
    id: 'interactive-loops',
    index: '03',
    title: 'Interactive Web Scrub Packs',
    summary:
      'Frame-accurate gaze and gesture loops engineered for mouse tracking, mobile touch swipes, reduced-motion fallbacks, and sub-4 MB delivery.',
    deliverables: [
      'Faststart H.264 4-frame keyframe MP4',
      'Matched WebP fallback posters',
      'Browser scrubbing & accessibility specs',
    ],
  },
  {
    id: 'campaign-films',
    index: '04',
    title: 'Campaign Shorts & Episodic Loops',
    summary:
      'Short-form tactile launch films, social stings, and miniature diorama sets built for product reveals, kids media, and packaging launches.',
    deliverables: [
      '15s–60s master campaign cuts',
      '16:9, 9:16 & 1:1 social loop kit',
      'Clean layered stills for print & retail',
    ],
  },
];

export const processStages: ProcessStage[] = [
  {
    step: '01',
    title: 'Wool Sketch & Silhouette',
    duration: 'Week 1',
    headline: 'Find the unmistakable nose, brow, and posture before touching 3D.',
    description:
      'We translate your brand voice into three distinct silhouette sketches, material dye cards, and gaze studies. Every character is tested at hero scale and 48px avatar scale from day one.',
    clientInputs: [
      'Brand tone, audience & launch moment',
      'Primary surfaces (web hero, film, packaging)',
      'Any non-negotiable palette hues',
    ],
    studioOutputs: [
      '3 silhouette & personality explorations',
      'Final orthographic character turnaround',
      'Physical wool & fabric reference board',
    ],
  },
  {
    step: '02',
    title: 'Sculpt, Groom & Lookdev',
    duration: 'Weeks 2–3',
    headline: 'Layer clumped curls, peach fuzz, and warm studio light.',
    description:
      'Our groomers build multi-pass wool strands, stray edge fibers, and stitched garments inside a virtual crimson or bespoke tabletop cyclorama. You sign off on full-resolution clay and lit turntables.',
    clientInputs: [
      'Feedback on clay proportions & nose/eye warmth',
      'Approval of studio backdrop & key-light mood',
    ],
    studioOutputs: [
      'High-resolution clay & shaded turntables',
      'Macro fiber & blush detail sign-off frames',
      'Locked lighting & camera framing guide',
    ],
  },
  {
    step: '03',
    title: 'Rigging & Motion Tests',
    duration: 'Weeks 4–5',
    headline: 'Teach the character how to glance, blink, and hold attention.',
    description:
      'We wire facial blendshapes, eye darts, and neck arcs tuned specifically for natural head turns or stop-motion narrative beats. Interactive rigs are previewed live in the browser before final render.',
    clientInputs: [
      'Key gestures, copy beats & interaction triggers',
      'Timing approval on 24fps playblasts',
    ],
    studioOutputs: [
      'Playblast animation pass with timing notes',
      'Interactive gaze-arc browser prototype',
      'Expression library (curious, delighted, focused)',
    ],
  },
  {
    step: '04',
    title: 'Master Loops & Web Handoff',
    duration: 'Week 6',
    headline: 'Deliver faststart web video, crisp stills, and clean studio files.',
    description:
      'We render final frames, encode keyframe-dense H.264 faststart loops alongside matched WebP posters, and package clean source scenes plus usage notes so your engineering team ships without friction.',
    clientInputs: [
      'Target aspect ratios & file-size budgets',
      'Final review on staging preview',
    ],
    studioOutputs: [
      '1920×1080 faststart 4-frame keyframe MP4',
      'Matched WebP hero posters & social crops',
      'Clean handoff dossier & licensing summary',
    ],
  },
];

export const studioOpenings: StudioOpening[] = [
  {
    id: 'character-groomer',
    role: 'Senior Character Groomer (Houdini / Blender)',
    type: 'Freelance Roster · Remote',
    location: 'US / UK / EU Timezones',
    summary:
      'Craft needle-felted merino hair clumps, soft edge fuzz, and stitched knit garments that hold up in macro 4K close-ups.',
    focus: ['Houdini Groom', 'Cycles / Karma Lookdev', 'Fabric Shaders'],
  },
  {
    id: 'lighting-td',
    role: 'Stop-Motion Lighting & Miniature TD',
    type: 'Project-Based · Hybrid / Remote',
    location: 'Portland or Bristol overlap',
    summary:
      'Build tactile tabletop lighting rigs, velvet cycloramas, and gentle depth-of-field cameras that feel physically hand-shot.',
    focus: ['ACES Color', 'Macro Camera', 'Diorama Props'],
  },
  {
    id: 'motion-engineer',
    role: 'Interactive Web Motion Engineer',
    type: 'Contract Partner · Remote',
    location: 'Anywhere (Async-friendly)',
    summary:
      'Bridge rendered character packs and browser polish: keyframe scrubbing, touch physics, reduced-motion elegance, and crisp layout fidelity.',
    focus: ['TypeScript + Vite', 'Video Scrubbing', 'A11y Motion'],
  },
];
