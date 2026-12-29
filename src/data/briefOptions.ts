import type { BriefIntentId } from '../config/siteConfig';

export interface BriefIntentOption {
  id: BriefIntentId;
  label: string;
  shortLabel: string;
  description: string;
  scopePlaceholder: string;
  notesPlaceholder: string;
}

export const briefIntents: BriefIntentOption[] = [
  {
    id: 'project',
    label: 'Start a Product / Project',
    shortLabel: 'Project',
    description: 'Software MVP, SaaS interface, launch page, or interactive product build.',
    scopePlaceholder: 'e.g. Interactive onboarding & web app MVP for our new SaaS',
    notesPlaceholder:
      'Share what you are building, target launch window, key user problem, and any reference links...',
  },
  {
    id: 'roster',
    label: 'Growth & Advisory Sprint',
    shortLabel: 'Advisory',
    description: 'Activation audits, funnel experiments, or focused product strategy sprints.',
    scopePlaceholder: 'e.g. Growth & Activation Overhaul — 3-week sprint',
    notesPlaceholder:
      'Share your current product stage, key metric or drop-off challenge, and preferred cadence...',
  },
  {
    id: 'hello',
    label: 'Quick Hello & Connect',
    shortLabel: 'Hello',
    description: 'Partnerships, speaking, collaborations, or a quick intro note.',
    scopePlaceholder: 'e.g. Quick intro about collaborating on a new product',
    notesPlaceholder:
      'Write a short note with context, timeline, and how you would like to connect...',
  },
];

export const briefDeliverables = [
  'Product Strategy & Scoping',
  'Web App MVP (React / TypeScript)',
  'Growth & Activation Funnel',
  'Design System & UI Polish',
  'Launch & Landing Page',
  'Advisory & Teardown',
] as const;

export const briefTimelines = [
  'Next 2–4 weeks (Sprint)',
  '4–6 weeks (Full Build)',
  'Next quarter (Flexible)',
  'Exploratory / Scoping',
] as const;

export const briefBudgets = [
  'Sprint / Fixed Scope',
  'Monthly Advisory Retainer',
  'Equity / Co-build Discussion',
  'Just Exploring / Say Hello',
] as const;
