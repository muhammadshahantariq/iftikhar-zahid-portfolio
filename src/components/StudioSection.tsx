import {
  studioCapabilities,
  studioOpenings,
  studioStats,
  type StudioOpening,
} from '../data/studio';

interface StudioSectionProps {
  onSelectOpening: (opening: StudioOpening) => void;
}

export function StudioSection({ onSelectOpening }: StudioSectionProps) {
  return (
    <section id="studio" className="section-shell section-night">
      <div className="section-inner">
        <div className="section-head">
          <div>
            <span className="eyebrow eyebrow-light">The Studio · Craft &amp; Bench</span>
            <h2 className="section-title">Tactile craft, tuned for real screens.</h2>
          </div>
          <p className="section-lead">
            Feltling is a small-batch 3D character house combining handmade needle-felt
            aesthetics with lightweight browser playback. We treat every stray wool fiber
            and 4-frame keyframe with the same stubborn care.
          </p>
        </div>

        <div className="stats-grid">
          {studioStats.map((stat) => (
            <div key={stat.label} className="stat-card">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
              <p className="stat-detail">{stat.detail}</p>
            </div>
          ))}
        </div>

        <div className="capabilities-grid">
          {studioCapabilities.map((cap) => (
            <article key={cap.id} className="capability-card">
              <span className="capability-index">{cap.index}</span>
              <h3 className="capability-title">{cap.title}</h3>
              <p className="capability-summary">{cap.summary}</p>
              <ul className="capability-list">
                {cap.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div id="openings" className="openings-block">
          <div className="openings-head">
            <span className="eyebrow eyebrow-light">Openings &amp; Freelance Roster</span>
            <h3 className="openings-title">Pull up a stool at the Feltling bench.</h3>
            <p className="section-lead">
              We partner with independent groomers, miniature lighting TDs, and motion
              engineers on sprint-based studio productions. Pick a role to prefill a local
              roster introduction brief.
            </p>
          </div>

          <div className="openings-list">
            {studioOpenings.map((opening) => (
              <div key={opening.id} className="opening-row">
                <div>
                  <div className="opening-meta">
                    {opening.type} · {opening.location}
                  </div>
                  <h4 className="opening-role">{opening.role}</h4>
                  <p className="opening-summary">{opening.summary}</p>
                  <div className="opening-tags">
                    {opening.focus.map((tag) => (
                      <span key={tag} className="opening-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    className="pill"
                    onClick={() => onSelectOpening(opening)}
                  >
                    Prepare roster brief →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
