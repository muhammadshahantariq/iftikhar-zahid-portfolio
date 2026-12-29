import { useState } from 'react';
import {
  workCategories,
  worksData,
  type WorkCategory,
  type WorkItem,
} from '../data/works';

interface WorksSectionProps {
  onInspectWork: (work: WorkItem) => void;
}

export function WorksSection({ onInspectWork }: WorksSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | WorkCategory>('All');

  const visibleWorks =
    selectedCategory === 'All'
      ? worksData
      : worksData.filter((item) => item.category === selectedCategory);

  return (
    <section id="works" className="section-shell section-bone">
      <div className="section-inner">
        <div className="section-head">
          <div>
            <span className="eyebrow eyebrow-dark">Selected Works · 2025–2026</span>
            <h2 className="section-title">Characters built to hold a room.</h2>
          </div>
          <p className="section-lead">
            Every Feltling character starts as a wool silhouette and finishes as a
            frame-accurate web loop, broadcast film, or miniature packaging world. Inspect
            any study below for material and rig specs.
          </p>
        </div>

        <div className="filter-row" role="tablist" aria-label="Filter projects by craft">
          {workCategories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`filter-pill${selectedCategory === category ? ' active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="works-grid">
          {visibleWorks.map((work) => (
            <article key={work.id} className="work-card">
              <div className="work-media-wrap">
                <img
                  className="work-media"
                  src={work.imageSrc}
                  alt={work.imageAlt}
                  width={1440}
                  height={810}
                  loading="eager"
                  decoding="async"
                />
                <span className="work-badge">{work.category}</span>
              </div>

              <div className="work-body">
                <div className="work-meta-row">
                  <span>{work.client}</span>
                  <span>{work.year}</span>
                </div>

                <h3 className="work-title">{work.title}</h3>
                <p className="work-summary">{work.summary}</p>

                <div className="work-specs-inline">
                  {work.specs.slice(0, 2).map((spec) => (
                    <span key={spec.label} className="spec-chip">
                      {spec.value}
                    </span>
                  ))}
                </div>

                <div className="work-actions">
                  <button
                    type="button"
                    className="work-card-btn"
                    onClick={() => onInspectWork(work)}
                  >
                    Inspect project
                    <span aria-hidden="true">→</span>
                  </button>
                  <span className="work-duration">{work.duration} sprint</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
