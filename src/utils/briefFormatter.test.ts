import { describe, expect, it } from 'vitest';
import {
  buildBriefFilename,
  createBriefReferenceCode,
  formatBriefMarkdown,
} from './briefFormatter';

describe('briefFormatter', () => {
  const fixedDate = new Date('2026-06-15T10:00:00.000Z');

  it('formats a complete project brief with deliverables and local notice', () => {
    const md = formatBriefMarkdown(
      {
        intent: 'project',
        senderName: 'Mina Cho',
        organization: 'PulseDesk',
        headline: 'Interactive onboarding for SaaS launch',
        timeline: '4–6 weeks (Full Build)',
        budget: 'Sprint / Fixed Scope',
        deliverables: ['Product Strategy & Scoping', 'Web App MVP (React / TypeScript)'],
        notes: 'Looking for a fast, high-contrast web experience.',
        referenceWork: 'PulseDesk — AI Support Triage',
      },
      fixedDate
    );

    expect(md).toContain('# Shahan Local Project Brief (SHN-20260615)');
    expect(md).toContain('hello@shahan.example');
    expect(md).toContain('Product / Software Project');
    expect(md).toContain('- [x] Product Strategy & Scoping');
    expect(md).toContain('Reference Case Study**: PulseDesk — AI Support Triage');
    expect(md).toContain('Nothing was transmitted externally');
  });

  it('omits deliverables checklist and engagement fields for quick hello notes', () => {
    const md = formatBriefMarkdown(
      {
        intent: 'hello',
        senderName: 'Devon Reed',
        organization: 'Beacon Labs',
        headline: 'Quick intro',
        timeline: 'Exploratory / Scoping',
        budget: 'Just Exploring / Say Hello',
        deliverables: ['Product Strategy & Scoping'],
        notes: 'Would love to connect on growth.',
      },
      fixedDate
    );

    expect(md).toContain('Quick Hello & Connect');
    expect(md).not.toContain('## Requested Deliverables');
    expect(md).not.toContain('Engagement Format');
  });

  it('creates clean deterministic reference codes and safe filenames', () => {
    expect(createBriefReferenceCode(fixedDate)).toBe('SHN-20260615');
    expect(
      buildBriefFilename({
        intent: 'project',
        senderName: '',
        organization: '',
        headline: 'SaaS Launch: Web + Growth!',
        timeline: '',
        budget: '',
        deliverables: [],
        notes: '',
      })
    ).toBe('shahan-brief-saas-launch-web-growth.md');
  });
});
