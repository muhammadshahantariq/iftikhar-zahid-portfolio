import { useMemo, useState } from 'react';
import { siteConfig, type BriefIntentId } from '../config/siteConfig';
import {
  briefBudgets,
  briefDeliverables,
  briefIntents,
  briefTimelines,
} from '../data/briefOptions';
import { useClipboard } from '../hooks/useClipboard';
import {
  buildBriefFilename,
  downloadTextFile,
  formatBriefMarkdown,
  type ProjectBriefInput,
} from '../utils/briefFormatter';

export interface BriefDraftState {
  intent: BriefIntentId;
  senderName: string;
  organization: string;
  headline: string;
  timeline: string;
  budget: string;
  deliverables: string[];
  notes: string;
  referenceWork: string;
}

interface BriefBuilderProps {
  draft: BriefDraftState;
  onChangeDraft: (updater: (prev: BriefDraftState) => BriefDraftState) => void;
}

export function BriefBuilder({ draft, onChangeDraft }: BriefBuilderProps) {
  const briefClipboard = useClipboard(2400);
  const emailClipboard = useClipboard(2200);
  const [downloadNote, setDownloadNote] = useState('');

  const activeIntent =
    briefIntents.find((item) => item.id === draft.intent) ?? briefIntents[0];

  const briefInput: ProjectBriefInput = useMemo(
    () => ({
      intent: draft.intent,
      senderName: draft.senderName,
      organization: draft.organization,
      headline: draft.headline,
      timeline: draft.timeline,
      budget: draft.budget,
      deliverables: draft.deliverables,
      notes: draft.notes,
      referenceWork: draft.referenceWork || undefined,
    }),
    [draft]
  );

  const formattedMarkdown = useMemo(
    () => formatBriefMarkdown(briefInput),
    [briefInput]
  );

  const toggleDeliverable = (item: string) => {
    onChangeDraft((prev) => {
      const exists = prev.deliverables.includes(item);
      return {
        ...prev,
        deliverables: exists
          ? prev.deliverables.filter((entry) => entry !== item)
          : [...prev.deliverables, item],
      };
    });
  };

  const handleDownload = () => {
    const filename = buildBriefFilename(briefInput);
    downloadTextFile(filename, formattedMarkdown);
    setDownloadNote(`Saved ${filename} locally.`);
    window.setTimeout(() => setDownloadNote(''), 3000);
  };

  return (
    <section id="brief" className="section-shell section-crimson">
      <div className="section-inner">
        <div className="section-head">
          <div>
            <span className="eyebrow eyebrow-light">Start a Conversation</span>
            <h2 className="section-title">Pack a crisp project brief locally.</h2>
          </div>
          <p className="section-lead">
            Shape your scope right here, then copy the Markdown or download a clean file
            to attach in your own email client. Zero tracking, zero forms sent to a
            server.
          </p>
        </div>

        <div className="local-notice-pill">
          <span aria-hidden="true">✳︎</span>
          <span>Local-only studio brief tool — nothing is transmitted externally</span>
        </div>

        <div className="brief-intent-row" role="tablist" aria-label="Brief intent">
          {briefIntents.map((option) => (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={draft.intent === option.id}
              className={`brief-intent-btn${draft.intent === option.id ? ' active' : ''}`}
              onClick={() =>
                onChangeDraft((prev) => ({
                  ...prev,
                  intent: option.id,
                }))
              }
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="brief-form-card">
            <p className="brief-status-note">{activeIntent.description}</p>

            {draft.referenceWork ? (
              <div className="brief-ref-chip">
                <span>
                  Reference case study: <strong>{draft.referenceWork}</strong>
                </span>
                <button
                  type="button"
                  className="brief-ref-clear"
                  onClick={() =>
                    onChangeDraft((prev) => ({ ...prev, referenceWork: '' }))
                  }
                >
                  Clear
                </button>
              </div>
            ) : null}

            <div className="field-row-2">
              <div className="field-group">
                <label className="field-label" htmlFor="brief-name">
                  Your name
                </label>
                <input
                  id="brief-name"
                  className="field-input"
                  type="text"
                  value={draft.senderName}
                  placeholder="e.g. Clara Lin"
                  onChange={(e) =>
                    onChangeDraft((prev) => ({ ...prev, senderName: e.target.value }))
                  }
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="brief-org">
                  Brand, studio, or publication
                </label>
                <input
                  id="brief-org"
                  className="field-input"
                  type="text"
                  value={draft.organization}
                  placeholder="e.g. Alder Audio"
                  onChange={(e) =>
                    onChangeDraft((prev) => ({ ...prev, organization: e.target.value }))
                  }
                />
              </div>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="brief-headline">
                {draft.intent === 'roster' ? 'Role or craft discipline' : 'Project headline'}
              </label>
              <input
                id="brief-headline"
                className="field-input"
                type="text"
                value={draft.headline}
                placeholder={activeIntent.scopePlaceholder}
                onChange={(e) =>
                  onChangeDraft((prev) => ({ ...prev, headline: e.target.value }))
                }
              />
            </div>

            {draft.intent !== 'hello' ? (
              <div className="field-row-2">
                <div className="field-group">
                  <label className="field-label" htmlFor="brief-timeline">
                    Target timing
                  </label>
                  <select
                    id="brief-timeline"
                    className="field-select"
                    value={draft.timeline}
                    onChange={(e) =>
                      onChangeDraft((prev) => ({ ...prev, timeline: e.target.value }))
                    }
                  >
                    {briefTimelines.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field-group">
                  <label className="field-label" htmlFor="brief-budget">
                    {draft.intent === 'roster' ? 'Rate / engagement' : 'Budget band'}
                  </label>
                  <select
                    id="brief-budget"
                    className="field-select"
                    value={draft.budget}
                    onChange={(e) =>
                      onChangeDraft((prev) => ({ ...prev, budget: e.target.value }))
                    }
                  >
                    {briefBudgets.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ) : null}

            {draft.intent === 'project' ? (
              <div className="field-group">
                <span className="field-label">Deliverables in scope</span>
                <div className="deliverable-pills">
                  {briefDeliverables.map((item) => {
                    const selected = draft.deliverables.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={selected}
                        className={`deliverable-pill${selected ? ' selected' : ''}`}
                        onClick={() => toggleDeliverable(item)}
                      >
                        {selected ? '✓ ' : '+ '}
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            <div className="field-group">
              <label className="field-label" htmlFor="brief-notes">
                Notes, mood, or links
              </label>
              <textarea
                id="brief-notes"
                className="field-textarea"
                value={draft.notes}
                placeholder={activeIntent.notesPlaceholder}
                onChange={(e) =>
                  onChangeDraft((prev) => ({ ...prev, notes: e.target.value }))
                }
              />
            </div>

            <div className="brief-form-footer">
              <div className="brief-actions">
                <button
                  type="button"
                  className="brief-btn-primary"
                  onClick={() => void briefClipboard.copy(formattedMarkdown)}
                >
                  {briefClipboard.copied ? 'Brief copied ✓' : 'Copy brief'}
                </button>

                <button
                  type="button"
                  className="brief-btn-outline"
                  onClick={handleDownload}
                >
                  Download .md
                </button>

                <button
                  type="button"
                  className="brief-btn-outline"
                  onClick={() => window.print()}
                >
                  Print / PDF
                </button>

                <button
                  type="button"
                  className="brief-btn-outline"
                  onClick={() => void emailClipboard.copy(siteConfig.contactEmail)}
                >
                  {emailClipboard.copied
                    ? `Copied ${siteConfig.contactEmail}`
                    : `Copy ${siteConfig.contactEmail}`}
                </button>
              </div>

              <p className="brief-status-note" aria-live="polite">
                {downloadNote ||
                  (briefClipboard.copied
                    ? `Brief copied locally. Paste into an email addressed to ${siteConfig.contactEmail}.`
                    : `Ready to export locally. Send via your own mail client to ${siteConfig.contactEmail} (placeholder studio address).`)}
              </p>
            </div>
        </div>

        <div className="brief-print-sheet" aria-hidden="true">
          <pre className="brief-print-pre">{formattedMarkdown}</pre>
        </div>
      </div>
    </section>
  );
}
