import React from 'react';
import { achievementItems } from '../data/portfolioData';

export function Achievements({ t, lang }) {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{t.achievements.eyebrow}</span>
          <h2 className="section-title">{t.achievements.title}</h2>
          <p className="section-lead">{t.achievements.lead}</p>
        </header>

        <div className="achievements-grid">
          {achievementItems.map((item) => (
            <article key={item.id} className="card achievement-card">
              <div className="project-meta">
                <span className="badge badge--placeholder">{item.status[lang]}</span>
                <span className="badge badge--neutral">{item.date}</span>
              </div>
              <h3 className="achievement-title">{item.title[lang]}</h3>
              <p className="achievement-issuer">{item.issuer[lang]}</p>
              <p className="achievement-desc">{item.description[lang]}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
