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
    label: 'Commission a Project',
    shortLabel: 'Project',
    description: 'Brand mascot, interactive web hero loop, or stop-motion campaign film.',
    scopePlaceholder: 'e.g. Interactive felt mascot for our autumn product launch',
    notesPlaceholder:
      'Share character personality, target launch window, key surfaces (web hero, film, packaging), and visual references...',
  },
  {
    id: 'roster',
    label: 'Join the Studio Roster',
    shortLabel: 'Roster',
    description: 'Freelance groomers, lighting TDs, character riggers, and web motion engineers.',
    scopePlaceholder: 'e.g. Senior Character Groomer — Houdini / Blender',
    notesPlaceholder:
      'Share your reel link (if public), primary discipline, timezone overlap, and upcoming weekly availability...',
  },
  {
    id: 'hello',
    label: 'Quick Hello & Licensing',
    shortLabel: 'Hello',
    description: 'Press inquiries, speaking invites, art print licensing, or general studio notes.',
    scopePlaceholder: 'e.g. Editorial feature on Feltling tactile web characters',
    notesPlaceholder:
      'Write a short note with context, publication or event date, and how you would like us to follow up...',
  },
];

export const briefDeliverables = [
  'Interactive Hero Scrub Loop',
  'Original 3D Brand Character',
  'Campaign Short Film (15–30s)',
  'Expression & Pose Sticker Kit',
  '4K Packaging & Poster Stills',
  'Web Engineering Handoff',
] as const;

export const briefTimelines = [
  'Next 4 weeks (Sprint)',
  '6–8 weeks (Full Character)',
  'Next quarter (Flexible)',
  'Exploratory / Scoping',
] as const;

export const briefBudgets = [
  '$15k – $25k (Single Hero Loop)',
  '$25k – $50k (Character + Web Pack)',
  '$50k – $90k (Full Campaign World)',
  'Discuss / Roster Rate',
] as const;
