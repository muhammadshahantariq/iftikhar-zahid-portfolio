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
  brandName: 'Feltling',
  brandMark: 'Feltling®',
  brandSymbol: '✳︎',
  studioTagline: 'Tactile 3D Character & Stop-Motion Studio',
  contactEmail: 'hi@feltling.example',
  locationLabel: 'Studio 4B, Alder Lane · Portland & Bristol (Fictional Demo Studio)',
  availabilityNote: 'Booking Q2–Q3 character sprints & interactive web loops',
  hero: {
    videoSrc: '/media/feltling-hero.mp4',
    posterSrc: '/media/poster.webp',
    posterAlt: 'Pip, a handmade red-backdrop wool felt 3D character in an olive collared shirt looking toward the viewer',
    introLineOne: 'Hey there, meet Pip,',
    introLineTwo: "Feltling's Tactile Character & Motion Guide",
    typewriterDefault:
      'Glad you stopped in. Tactile craft finds us. Now, what are we shaping?',
    scrubSensitivity: 0.85,
  },
  navLinks: [
    { label: 'Works', href: '#works' },
    { label: 'Studio', href: '#studio' },
    { label: 'Process', href: '#process' },
    { label: 'Openings', href: '#openings' },
  ] as NavItem[],
  navCta: {
    label: 'Get in touch',
    href: '#brief',
  },
  heroIntentPills: [
    {
      id: 'pitch',
      label: 'Pitch us an idea',
      action: 'brief',
      targetId: 'brief',
      briefIntent: 'project',
      characterLine: 'Love a fresh brief. Pick your deliverables below and pack a clean Markdown note.',
    },
    {
      id: 'work',
      label: 'Come work here',
      action: 'scroll',
      targetId: 'openings',
      briefIntent: 'roster',
      characterLine: 'Groomers, lighters, and motion engineers — check our open studio benches below.',
    },
    {
      id: 'hello',
      label: 'Send a brief hello',
      action: 'brief',
      targetId: 'brief',
      briefIntent: 'hello',
      characterLine: 'Press, licensing, or a quick studio note — draft it locally in thirty seconds.',
    },
    {
      id: 'operate',
      label: 'See how we operate',
      action: 'scroll',
      targetId: 'process',
      characterLine: 'From raw wool silhouette to 4-frame web scrub packs — here is our four-stage bench.',
    },
  ] as HeroIntentPill[],
};
