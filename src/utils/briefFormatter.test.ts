import { describe, expect, it } from 'vitest';
import {
  buildBriefFilename,
  createBriefReferenceCode,
  formatBriefMarkdown,
} from './briefFormatter';

describe('briefFormatter', () => {
  const fixedDate = new Date('2026-06-15T10:00:00.000Z');

  it('formats a complete project commission brief with deliverables and local notice', () => {
    const md = formatBriefMarkdown(
      {
        intent: 'project',
        senderName: 'Mina Cho',
        organization: 'Marrow Audio',
        headline: 'Interactive wool character for autumn launch',
        timeline: '6–8 weeks (Full Character)',
        budget: '$25k – $50k (Character + Web Pack)',
        deliverables: ['Interactive Hero Scrub Loop', 'Original 3D Brand Character'],
        notes: 'Looking for a warm crimson tabletop aesthetic.',
        referenceWork: 'Pip & The Signal Booth',
      },
      fixedDate
    );

    expect(md).toContain('# Feltling Local Project Brief (FLT-20260615)');
    expect(md).toContain('hi@feltling.example');
    expect(md).toContain('Project Commission');
    expect(md).toContain('- [x] Interactive Hero Scrub Loop');
    expect(md).toContain('Reference Case Study**: Pip & The Signal Booth');
    expect(md).toContain('Nothing was transmitted externally');
  });

  it('omits deliverables checklist and budget fields for quick hello notes', () => {
    const md = formatBriefMarkdown(
      {
        intent: 'hello',
        senderName: 'Devon Reed',
        organization: 'Frame Journal',
        headline: 'Interview request',
        timeline: 'Exploratory / Scoping',
        budget: 'Discuss / Roster Rate',
        deliverables: ['Interactive Hero Scrub Loop'],
        notes: 'Short Q&A on wool shader workflows.',
      },
      fixedDate
    );

    expect(md).toContain('Quick Hello & Licensing');
    expect(md).not.toContain('## Requested Deliverables');
    expect(md).not.toContain('Budget / Rate Band');
  });

  it('creates clean deterministic reference codes and safe filenames', () => {
    expect(createBriefReferenceCode(fixedDate)).toBe('FLT-20260615');
    expect(
      buildBriefFilename({
        intent: 'project',
        senderName: '',
        organization: '',
        headline: 'Autumn Mascot: Web + Film!',
        timeline: '',
        budget: '',
        deliverables: [],
        notes: '',
      })
    ).toBe('feltling-brief-autumn-mascot-web-film.md');
  });
});
