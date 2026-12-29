export type WorkCategory =
  | 'SaaS Product'
  | 'Fintech & Growth'
  | 'Software Tool'
  | 'Web Experience';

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
  'SaaS Product',
  'Fintech & Growth',
  'Software Tool',
  'Web Experience',
];

export const worksData: WorkItem[] = [
  {
    id: 'pulsedesk',
    slug: 'pulsedesk-ai-support-triage',
    title: 'PulseDesk — AI Support Triage',
    client: 'PulseDesk SaaS (Sample Case)',
    year: '2026',
    category: 'SaaS Product',
    imageSrc: '/manus-storage/public/async-images/YZYfuE4nwCQ75cdK3Ipk0H/image-1.webp',
    imageAlt:
      'PulseDesk dark charcoal SaaS support triage dashboard interface floating over a crimson and warm ivory backdrop',
    summary:
      'End-to-end B2B support triage workspace that routes incoming customer tickets, drafts context-aware replies, and surfaces churn signals.',
    brief:
      'Support teams were losing hours tagging repetitive billing and bug reports. I designed the core triage queue, keyboard-first command bar, and confidence-scored AI draft flow so agents clear queues twice as fast without losing human tone.',
    craftNote:
      'Built around a single split-pane triage view with instant keyboard shortcuts, live SLA countdown chips, and one-click macro insertion.',
    duration: '6 weeks',
    specs: [
      { label: 'Stack', value: 'React · TypeScript · Postgres' },
      { label: 'Core Flow', value: 'Keyboard-first AI ticket triage' },
      { label: 'Latency', value: 'Sub-180ms queue switching' },
      { label: 'Focus', value: 'B2B Activation & Retention' },
    ],
    deliverables: [
      'Product strategy & activation funnel redesign',
      'Interactive React + TypeScript triage workspace',
      'Confidence-scored reply composer & SLA alerts',
      'Self-serve onboarding checklist & empty states',
    ],
    suggestedBriefDeliverables: [
      'Product Strategy & Scoping',
      'Web App MVP (React / TypeScript)',
      'Growth & Activation Funnel',
    ],
    outcomes: [
      'Cut median first-response time by 46% across pilot teams',
      'Lifted Day-7 workspace activation from 34% to 61%',
      'Zero external bloat — clean, keyboard-driven UI',
    ],
  },
  {
    id: 'kitepay',
    slug: 'kitepay-creator-payouts',
    title: 'KitePay — Creator Payouts',
    client: 'KitePay Fintech (Sample Case)',
    year: '2026',
    category: 'Fintech & Growth',
    imageSrc: '/manus-storage/public/async-images/YZYfuE4nwCQ75cdK3Ipk0H/image-2.webp',
    imageAlt:
      'KitePay matte-black payment card and mobile payout balance screen on a warm bone plinth against a crimson backdrop',
    summary:
      'Cross-border payout experience and referral growth engine helping independent creators and remote contractors settle earnings in local currency.',
    brief:
      'Creators struggled with hidden FX spreads and slow bank settlements. We simplified onboarding to three verified steps, added transparent live fee breakdowns, and launched an invite loop that turned every payout receipt into a referral touchpoint.',
    craftNote:
      'Paired tactile, high-trust typography with instant fee sliders so users see exact take-home amounts before confirming a transfer.',
    duration: '8 weeks',
    specs: [
      { label: 'Platform', value: 'Mobile Web + Design System' },
      { label: 'Growth Loop', value: 'Receipt-driven creator referrals' },
      { label: 'FX Clarity', value: 'Live transparent fee calculator' },
      { label: 'Focus', value: 'KYC Drop-off & Viral K-Factor' },
    ],
    deliverables: [
      '3-step KYC & bank linking flow',
      'Live multi-currency payout & FX calculator',
      'Creator referral program & shareable payout cards',
      'Lifecycle onboarding email & in-app nudges',
    ],
    suggestedBriefDeliverables: [
      'Growth & Activation Funnel',
      'Design System & UI Polish',
      'Product Strategy & Scoping',
    ],
    outcomes: [
      'Reduced KYC onboarding drop-off by 33%',
      'Referral loop drove 28% of new monthly active creators',
      'Consistent mobile-first UI across 14 payout corridors',
    ],
  },
  {
    id: 'vergenotes',
    slug: 'verge-local-first-workspace',
    title: 'Verge — Local-First Workspace',
    client: 'Verge Software (Sample Case)',
    year: '2025',
    category: 'Software Tool',
    imageSrc: '/manus-storage/public/async-images/YZYfuE4nwCQ75cdK3Ipk0H/image-3.webp',
    imageAlt:
      'Verge desktop Markdown writing software workspace rendered on an angled charcoal frame against a crimson and ivory backdrop',
    summary:
      'Fast, distraction-free Markdown and project-spec workspace built for founders, engineers, and product writers who prefer local speed.',
    brief:
      'Heavy cloud docs felt sluggish for daily product specs and engineering notes. Verge delivers instant local-first editing, clean backlinks, and one-click Markdown/PDF export in a calm editorial layout.',
    craftNote:
      'Designed with zero modal clutter: a collapsible outline rail, crisp Swiss typography, and instant command-palette navigation.',
    duration: '5 weeks',
    specs: [
      { label: 'Architecture', value: 'Local-first · IndexedDB + Sync' },
      { label: 'Editor', value: 'Markdown + Slash Commands' },
      { label: 'Export', value: 'Clean .md, HTML & Print PDF' },
      { label: 'Focus', value: 'Speed & Daily Writing Habit' },
    ],
    deliverables: [
      'Desktop-grade web editor with offline persistence',
      'Command palette (Cmd+K) & instant full-text search',
      'Custom typography & print-ready PDF stylesheet',
      'Public launch landing page & interactive demo',
    ],
    suggestedBriefDeliverables: [
      'Web App MVP (React / TypeScript)',
      'Design System & UI Polish',
      'Launch & Landing Page',
    ],
    outcomes: [
      'Sub-16ms keystroke latency even on 20,000-word specs',
      '3.8× higher weekly retention among power users',
      'Featured in independent developer & product roundups',
    ],
  },
  {
    id: 'beacon',
    slug: 'beacon-launch-telemetry',
    title: 'Beacon — Launch Telemetry',
    client: 'Beacon Analytics (Sample Case)',
    year: '2025',
    category: 'Web Experience',
    imageSrc: '/manus-storage/public/async-images/YZYfuE4nwCQ75cdK3Ipk0H/image-4.webp',
    imageAlt:
      'Beacon modular software analytics widgets and funnel metrics arranged in an editorial composition with crimson accents',
    summary:
      'Lightweight product launch dashboard and interactive landing experience built to track signups, funnel drop-offs, and campaign attribution in real time.',
    brief:
      'Early-stage teams often drown in complex enterprise analytics before finding product-market fit. Beacon strips telemetry down to five clear cards: traffic source, signup conversion, activation rate, retention cohort, and revenue.',
    craftNote:
      'Combined interactive data cards with a tactile editorial landing page so visitors can test live funnel math before creating an account.',
    duration: '4 weeks',
    specs: [
      { label: 'Stack', value: 'TypeScript · Vite · Edge API' },
      { label: 'Footprint', value: '< 4 KB lightweight tracking script' },
      { label: 'Views', value: '5-card executive launch pulse' },
      { label: 'Focus', value: 'Conversion & Interactive Demo' },
    ],
    deliverables: [
      'Interactive landing page with live funnel sandbox',
      '5-card real-time launch telemetry dashboard',
      'UTM attribution & campaign comparison views',
      'Weekly digest export in Markdown & CSV',
    ],
    suggestedBriefDeliverables: [
      'Launch & Landing Page',
      'Growth & Activation Funnel',
      'Web App MVP (React / TypeScript)',
    ],
    outcomes: [
      'Interactive hero sandbox lifted demo-to-signup rate by 41%',
      'Replaced 4 separate spreadsheets for early launch teams',
      'Loads in under 0.8s on standard mobile connections',
    ],
  },
];
