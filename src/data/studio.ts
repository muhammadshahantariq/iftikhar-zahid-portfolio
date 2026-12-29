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
    value: '0 → 1',
    label: 'Product & MVP launches',
    detail: 'Taking raw ideas from rough wireframes to live, testable software.',
  },
  {
    value: 'Growth',
    label: 'Funnel & activation focus',
    detail: 'Designing onboarding, referrals, and retention loops that compound.',
  },
  {
    value: '2–6 wks',
    label: 'Focused build sprints',
    detail: 'Fast, iterative shipping with clear weekly milestones and demos.',
  },
  {
    value: '100%',
    label: 'Editable portfolio',
    detail: 'Swap in your own bio, case studies, and links anytime in minutes.',
  },
];

export const studioCapabilities: StudioCapability[] = [
  {
    id: 'product-strategy',
    index: '01',
    title: 'Product Strategy & Scoping',
    summary:
      'Sharpening ambiguous ideas into focused roadmaps, clear user flows, and high-leverage features that solve real customer pain.',
    deliverables: [
      'Problem framing & user journey maps',
      'MVP scope & prioritization matrix',
      'Competitive teardown & positioning',
    ],
  },
  {
    id: 'software-mvps',
    index: '02',
    title: 'Software & Web App Builds',
    summary:
      'Hands-on frontend and product engineering with React, TypeScript, and modern web tooling—built for speed, clarity, and polish.',
    deliverables: [
      'Responsive React + TypeScript interfaces',
      'Interactive prototypes & live sandboxes',
      'Clean, maintainable component systems',
    ],
  },
  {
    id: 'growth-loops',
    index: '03',
    title: 'Growth & Activation Systems',
    summary:
      'Turning curious visitors into active users through friction-free onboarding, clear value moments, and measurable acquisition loops.',
    deliverables: [
      'Activation funnel & drop-off audits',
      'Referral, pricing & lifecycle experiments',
      'Launch telemetry & conversion tracking',
    ],
  },
  {
    id: 'launch-stories',
    index: '04',
    title: 'Launch Pages & Brand Craft',
    summary:
      'High-contrast editorial websites and interactive product showcases that communicate value in the first five seconds.',
    deliverables: [
      'Conversion-focused launch landing pages',
      'Case study storytelling & product visuals',
      'Fast, accessible static & full-stack deploys',
    ],
  },
];

export const processStages: ProcessStage[] = [
  {
    step: '01',
    title: 'Discovery & Positioning',
    duration: 'Week 1',
    headline: 'Understand the user, the wedge, and what actually moves the needle.',
    description:
      'Before writing code or polishing pixels, we align on the core problem, target audience, and the single sharpest outcome this product or campaign needs to achieve.',
    clientInputs: [
      'Product goals, audience & current bottlenecks',
      'Existing analytics, customer feedback, or links',
      'Target launch window & constraints',
    ],
    studioOutputs: [
      'Focused scope & success metrics',
      'User flow & information architecture',
      'Prioritized sprint roadmap',
    ],
  },
  {
    step: '02',
    title: 'Design & Interactive Prototype',
    duration: 'Weeks 2–3',
    headline: 'Shape the interface, copy, and key interactions so you can feel it early.',
    description:
      'Instead of static decks, I build clean layouts, sharp copy, and clickable flows early so we can test hierarchy, onboarding clarity, and mobile responsiveness right away.',
    clientInputs: [
      'Feedback on tone, hierarchy & core flows',
      'Brand assets, product screenshots, or copy notes',
    ],
    studioOutputs: [
      'High-craft UI & responsive layouts',
      'Interactive prototype for early testing',
      'Refined headline & CTA messaging',
    ],
  },
  {
    step: '03',
    title: 'Build & Growth Instrumentation',
    duration: 'Weeks 4–5',
    headline: 'Ship clean software with real-world speed and measurable events.',
    description:
      'Translating approved designs into fast, accessible TypeScript and React code—complete with keyboard support, mobile polish, and clean event tracking.',
    clientInputs: [
      'API keys, domain preferences, or content updates',
      'Staging review & edge-case checks',
    ],
    studioOutputs: [
      'Production-ready web application or site',
      'Responsive desktop & mobile verification',
      'Clean analytics & conversion touchpoints',
    ],
  },
  {
    step: '04',
    title: 'Launch, Measure & Iterate',
    duration: 'Week 6',
    headline: 'Go live cleanly, watch real user behavior, and double down on what works.',
    description:
      'Shipping is day one, not the finish line. We launch, monitor activation and drop-off points, and ship fast follow-up refinements based on real signal.',
    clientInputs: [
      'Launch announcement & distribution channels',
      'Post-launch user feedback & priorities',
    ],
    studioOutputs: [
      'Live deployment & handoff documentation',
      'Post-launch funnel review & next-step backlog',
      'Clean, editable codebase you own completely',
    ],
  },
];

export const studioOpenings: StudioOpening[] = [
  {
    id: 'product-sprint',
    role: '0 → 1 Product & MVP Sprint',
    type: 'Project Collaboration · Remote',
    location: '2–6 Week Engagement',
    summary:
      'Go from an early product idea to a sharp, launch-ready web app, SaaS interface, or interactive showcase.',
    focus: ['Product Scope', 'React / TypeScript', 'Launch Ready'],
  },
  {
    id: 'growth-audit',
    role: 'Growth & Activation Overhaul',
    type: 'Advisory / Sprint · Remote',
    location: '2–4 Week Engagement',
    summary:
      'Diagnose signup drop-offs, redesign onboarding flows, and build repeatable acquisition & referral loops.',
    focus: ['Activation Funnel', 'Onboarding UX', 'Experimentation'],
  },
  {
    id: 'portfolio-site',
    role: 'Custom Website & Product Showcase',
    type: 'Fixed Scope · Remote',
    location: '1–3 Week Engagement',
    summary:
      'Editorial landing pages, founder portfolios, and interactive product launches built with speed and character.',
    focus: ['Brand Story', 'Interactive UI', 'Fast Delivery'],
  },
];
