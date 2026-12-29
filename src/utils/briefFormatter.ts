import type { BriefIntentId } from '../config/siteConfig';
import { siteConfig } from '../config/siteConfig';

export interface ProjectBriefInput {
  intent: BriefIntentId;
  senderName: string;
  organization: string;
  headline: string;
  timeline: string;
  budget: string;
  deliverables: string[];
  notes: string;
  referenceWork?: string;
}

const INTENT_LABELS: Record<BriefIntentId, string> = {
  project: 'Product / Software Project',
  roster: 'Growth & Advisory Sprint',
  hello: 'Quick Hello & Connect',
};

export function createBriefReferenceCode(date: Date = new Date()): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `IFZ-${y}${m}${d}`;
}

export function formatBriefMarkdown(
  input: ProjectBriefInput,
  date: Date = new Date()
): string {
  const ref = createBriefReferenceCode(date);
  const sender = input.senderName.trim() || 'Unnamed sender';
  const org = input.organization.trim() || 'Independent / TBD';
  const headline = input.headline.trim() || 'Untitled portfolio inquiry';
  const notes =
    input.notes.trim() || 'No extra notes yet — add project context before sharing.';

  const lines: string[] = [
    `# ${siteConfig.brandName} Local Project Brief (${ref})`,
    '',
    `- **Prepared for**: ${siteConfig.brandName} (${siteConfig.contactEmail})`,
    `- **Inquiry Track**: ${INTENT_LABELS[input.intent]}`,
    `- **From**: ${sender} — ${org}`,
    `- **Summary**: ${headline}`,
  ];

  if (input.referenceWork && input.referenceWork.trim()) {
    lines.push(`- **Reference Case Study**: ${input.referenceWork.trim()}`);
  }

  if (input.intent !== 'hello') {
    lines.push(`- **Target Timing**: ${input.timeline}`);
    lines.push(`- **Engagement Format**: ${input.budget}`);
  }

  if (input.intent === 'project') {
    lines.push('', '## Requested Deliverables');
    if (input.deliverables.length > 0) {
      for (const item of input.deliverables) {
        lines.push(`- [x] ${item}`);
      }
    } else {
      lines.push('- [ ] Open to recommendation');
    }
  }

  lines.push(
    '',
    '## Notes & Context',
    notes,
    '',
    '---',
    `Generated locally in the browser on ${date.toISOString().slice(0, 10)}. Nothing was transmitted externally; paste or attach this brief when emailing ${siteConfig.contactEmail}.`
  );

  return lines.join('\n');
}

export function buildBriefFilename(input: ProjectBriefInput): string {
  const slugBase = (input.headline.trim() || input.intent)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 36);
  return `iftikhar-brief-${slugBase || 'note'}.md`;
}

export function downloadTextFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
