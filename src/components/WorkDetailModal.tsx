import { useEffect } from 'react';
import type { WorkItem } from '../data/works';

interface WorkDetailModalProps {
  work: WorkItem | null;
  onClose: () => void;
  onStartSimilarBrief: (work: WorkItem) => void;
}

export function WorkDetailModal({
  work,
  onClose,
  onStartSimilarBrief,
}: WorkDetailModalProps) {
  useEffect(() => {
    if (!work) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [work, onClose]);

  if (!work) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-panel">
        <div className="modal-hero">
          <img
            src={work.imageSrc}
            alt={work.imageAlt}
            width={1440}
            height={810}
          />
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            ×
          </button>
        </div>

        <div className="modal-content">
          <div>
            <div className="modal-header-meta">
              <span>{work.category}</span>
              <span aria-hidden="true">·</span>
              <span>{work.client}</span>
              <span aria-hidden="true">·</span>
              <span>
                {work.year} ({work.duration})
              </span>
            </div>
            <h3 id="work-modal-title" className="modal-title">
              {work.title}
            </h3>
          </div>

          <div className="modal-copy-grid">
            <div className="modal-block">
              <h4>Creative Brief</h4>
              <p>{work.brief}</p>
            </div>
            <div className="modal-block">
              <h4>Tactile Craft &amp; Lookdev</h4>
              <p>{work.craftNote}</p>
            </div>
          </div>

          <div className="modal-specs-grid">
            {work.specs.map((spec) => (
              <div key={spec.label} className="modal-spec-card">
                <div className="modal-spec-label">{spec.label}</div>
                <div className="modal-spec-value">{spec.value}</div>
              </div>
            ))}
          </div>

          <div className="modal-lists-grid">
            <div className="modal-block">
              <h4>Delivered Assets</h4>
              <ul className="modal-list">
                {work.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="modal-block">
              <h4>Measured Outcomes</h4>
              <ul className="modal-list">
                {work.outcomes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-ghost-dark" onClick={onClose}>
              Back to works
            </button>
            <button
              type="button"
              className="btn-ink"
              onClick={() => onStartSimilarBrief(work)}
            >
              Draft a similar brief →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
