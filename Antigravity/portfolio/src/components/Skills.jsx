import React from 'react';
import { skillGroups } from '../data/portfolioData';

export function Skills({ t, lang }) {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{t.skills.eyebrow}</span>
          <h2 className="section-title">{t.skills.title}</h2>
          <p className="section-lead">{t.skills.lead}</p>
        </header>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article key={group.id} className="card skill-group-card">
              <div className="skill-group-header">
                <h3>{group.category[lang]}</h3>
                <span className="badge badge--neutral">{group.levelNote[lang]}</span>
              </div>
              <p className="skill-group-desc">{group.description[lang]}</p>
              <ul className="skill-list">
                {group.items.map((skill) => (
                  <li key={skill.name} className="skill-item">
                    <span className="skill-name">{skill.name}</span>
                    <span className="badge badge--placeholder">{skill.note[lang]}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
