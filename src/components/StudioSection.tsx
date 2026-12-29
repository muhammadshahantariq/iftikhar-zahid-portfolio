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
    <section id="about" className="section-shell section-night">
      <div className="section-inner">
        <div className="section-head">
          <div>
            <span className="eyebrow eyebrow-light">About Iftikhar · Growth &amp; Product</span>
            <h2 className="section-title">Mobile and web products, built properly.</h2>
          </div>
          <p className="section-lead">
            I&apos;m <strong>Iftikhar Zahid</strong> — a mobile and web development expert
            who works across product thinking, clean interfaces, and hands-on software.
            JavaScript and Java are part of my core toolkit. Edit this section in{' '}
            <code>src/data/studio.ts</code> anytime to add your personal story, links,
            and milestones.
          </p>
        </div>

        <div className="about-profile-card">
          <div className="about-profile-photo-wrap">
            <img
              className="about-profile-photo"
              src="/media/poster.webp"
              alt="Temporary profile image placeholder for Iftikhar Zahid"
              width={960}
              height={1080}
            />
            <span className="about-profile-photo-note">Replace with Iftikhar&apos;s photo</span>
          </div>
          <div className="about-profile-copy">
            <span className="eyebrow eyebrow-light">Iftikhar Zahid</span>
            <h3>Mobile &amp; Web Development Expert</h3>
            <p>
              I build practical mobile apps, responsive websites, and software experiences
              using JavaScript and Java. This photo is a temporary visual placeholder until
              your personal image is added.
            </p>
          </div>
        </div>

        <div className="skills-marquee" aria-label="Iftikhar Zahid skills">
          <div className="skills-marquee-track">
            <span>Mobile Development</span>
            <i aria-hidden="true">✳︎</i>
            <span>Web Development</span>
            <i aria-hidden="true">✳︎</i>
            <span>JavaScript</span>
            <i aria-hidden="true">✳︎</i>
            <span>Java</span>
            <i aria-hidden="true">✳︎</i>
            <span>Mobile Development</span>
            <i aria-hidden="true">✳︎</i>
            <span>Web Development</span>
            <i aria-hidden="true">✳︎</i>
            <span>JavaScript</span>
            <i aria-hidden="true">✳︎</i>
            <span>Java</span>
            <i aria-hidden="true">✳︎</i>
          </div>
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

        <div id="collaborate" className="openings-block">
          <div className="openings-head">
            <span className="eyebrow eyebrow-light">Ways to Collaborate</span>
            <h3 className="openings-title">Let&apos;s ship something sharp together.</h3>
            <p className="section-lead">
              Whether you need a 0-to-1 software MVP, a growth &amp; activation
              overhaul, or a custom product showcase, pick a track below to prefill a
              local brief.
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
                      Scope this track →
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
