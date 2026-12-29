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
  brandName: 'Iftikhar Zahid',
  brandMark: 'Iftikhar Zahid®',
  brandSymbol: '✳︎',
  studioTagline: 'Mobile & Web Development Portfolio',
  contactEmail: 'hello@iftikhar.example',
  locationLabel: 'Iftikhar Zahid · Mobile, Web & Software Development (Editable Portfolio)',
  availabilityNote: 'Open for mobile apps, web products & software collaborations',
  hero: {
    videoSrc: '/media/feltling-hero.mp4',
    posterSrc: '/media/poster.webp',
    posterAlt:
      'Interactive 3D character guide on a crimson studio backdrop looking toward the visitor',
    introLineOne: "Hey there, I'm Iftikhar,",
    introLineTwo: 'Mobile & Web Development Expert',
    typewriterDefault:
      'Glad you stopped by. I build mobile apps and web products people actually use. What are we shipping?',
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
      label: 'Start a project',
      action: 'brief',
      targetId: 'brief',
      briefIntent: 'project',
      characterLine:
        'Got a mobile app, website, or software idea in mind? Scope it below and export a clean brief.',
    },
    {
      id: 'work',
      label: 'About & skills',
      action: 'scroll',
      targetId: 'about',
      characterLine:
        'See my mobile development, web development, JavaScript, Java, and product skills.',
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
