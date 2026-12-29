export type BriefIntentId = 'project' | 'roster' | 'hello';

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroIntentPill {
  id: string;
  label: string;
  action: 'brief' | 'scroll';
  targetId: string;
  briefIntent?: BriefIntentId;
  characterLine: string;
}

export const siteConfig = {
  brandName: 'Shahan',
  brandMark: 'Shahan®',
  brandSymbol: '✳︎',
  studioTagline: 'Product, Growth & Software Portfolio',
  contactEmail: 'hello@shahan.example',
  locationLabel: 'Shahan Tariq · Product, Growth & Software (Editable Portfolio)',
  availabilityNote: 'Open for product advisory, growth sprints & software collaborations',
  hero: {
    videoSrc: '/media/feltling-hero.mp4',
    posterSrc: '/media/poster.webp',
    posterAlt:
      'Interactive 3D character guide on a crimson studio backdrop looking toward the visitor',
    introLineOne: "Hey there, I'm Shahan,",
    introLineTwo: 'Product, Growth & Software Builder',
    typewriterDefault:
      'Glad you stopped by. I build products people actually use. What are we shipping?',
    scrubSensitivity: 0.85,
  },
  navLinks: [
    { label: 'Works', href: '#works' },
    { label: 'About', href: '#about' },
    { label: 'Process', href: '#process' },
    { label: 'Collaborate', href: '#collaborate' },
  ] as NavItem[],
  navCta: {
    label: 'Get in touch',
    href: '#brief',
  },
  heroIntentPills: [
    {
      id: 'pitch',
      label: 'Pitch a product idea',
      action: 'brief',
      targetId: 'brief',
      briefIntent: 'project',
      characterLine:
        'Got a software product or growth experiment in mind? Scope it below and export a clean brief.',
    },
    {
      id: 'work',
      label: 'About & experience',
      action: 'scroll',
      targetId: 'about',
      characterLine:
        'See how I blend product strategy, growth loops, and hands-on software craft.',
    },
    {
      id: 'hello',
      label: 'Send a quick hello',
      action: 'brief',
      targetId: 'brief',
      briefIntent: 'hello',
      characterLine:
        'Advisory, partnerships, or a quick intro — draft a crisp note locally in thirty seconds.',
    },
    {
      id: 'operate',
      label: 'See how I work',
      action: 'scroll',
      targetId: 'process',
      characterLine:
        'From problem discovery to shipped software and measurable growth — here is my four-stage flow.',
    },
  ] as HeroIntentPill[],
};
