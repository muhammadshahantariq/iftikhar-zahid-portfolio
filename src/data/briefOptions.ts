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
    label: 'Start a Mobile / Web Project',
    shortLabel: 'Project',
    description: 'Mobile app, website, web application, JavaScript interface, or Java software build.',
    scopePlaceholder: 'e.g. Mobile app MVP for our new service',
    notesPlaceholder:
      'Share what you are building, target launch window, key user problem, and any reference links...',
  },
  {
    id: 'roster',
    label: 'Growth & Advisory Sprint',
    shortLabel: 'Advisory',
    description: 'Development consultation, technical planning, or focused software sprint.',
    scopePlaceholder: 'e.g. JavaScript web app development sprint',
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
  'Mobile App Development',
  'Web Development',
  'JavaScript Interface',
  'Java Software Development',
  'UI / UX & Responsive Design',
  'Technical Planning & Advisory',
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
