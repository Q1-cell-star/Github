import React from 'react';
import { activityItems } from '../data/portfolioData';

export function Activities({ t, lang }) {
  return (
    <section id="activities" className="section">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{t.activities.eyebrow}</span>
          <h2 className="section-title">{t.activities.title}</h2>
          <p className="section-lead">{t.activities.lead}</p>
        </header>

        <div className="activities-grid">
          {activityItems.map((item) => (
            <article key={item.id} className="card activity-card">
              <div className="project-meta">
                <span className="badge badge--placeholder">{item.type[lang]}</span>
                <span className="badge badge--neutral">{item.period}</span>
              </div>
              <h3 className="activity-title">{item.title[lang]}</h3>
              <p className="activity-org">{item.organization[lang]}</p>
              <p className="activity-summary">{item.summary[lang]}</p>
              <p className="activity-role">{item.contribution[lang]}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
