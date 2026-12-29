import { useState } from 'react';
import { processStages } from '../data/studio';

interface ProcessSectionProps {
  onStartBriefFromProcess: () => void;
}

export function ProcessSection({ onStartBriefFromProcess }: ProcessSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = processStages[activeIndex];

  return (
    <section id="process" className="section-shell section-bone">
      <div className="section-inner">
        <div className="section-head">
          <div>
            <span className="eyebrow eyebrow-dark">How I Work</span>
            <h2 className="section-title">Four clear steps from idea to launch.</h2>
          </div>
          <p className="section-lead">
            No bloated slide decks or mystery weeks. Every product or growth sprint
            moves through four focused stages with working prototypes and measurable
            milestones.
          </p>
        </div>

        <div className="process-tabs" role="tablist" aria-label="Production stages">
          {processStages.map((stage, index) => (
            <button
              key={stage.step}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              className={`stage-tab${index === activeIndex ? ' active' : ''}`}
              onClick={() => setActiveIndex(index)}
            >
              <div className="stage-tab-step">Stage {stage.step}</div>
              <div className="stage-tab-title">{stage.title}</div>
              <div className="stage-tab-duration">{stage.duration}</div>
            </button>
          ))}
        </div>

        <div className="process-detail-card" role="tabpanel">
          <div>
            <span className="process-stage-badge">
              Stage {current.step} · {current.duration}
            </span>
            <h3 className="process-headline">{current.headline}</h3>
            <p className="process-desc">{current.description}</p>
            <button
              type="button"
              className="btn-ink"
              onClick={onStartBriefFromProcess}
            >
              Scope a sprint in the brief builder →
            </button>
          </div>

          <div className="process-columns">
            <div className="process-box">
              <h4>What we need from you</h4>
              <ul className="modal-list">
                {current.clientInputs.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="process-box">
              <h4>What gets shipped</h4>
              <ul className="modal-list">
                {current.studioOutputs.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
