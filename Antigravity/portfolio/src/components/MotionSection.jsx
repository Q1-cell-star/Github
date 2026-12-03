import React, { useState } from 'react';
import { motionItems } from '../data/portfolioData';

export function MotionSection({ t, lang }) {
  const [selectedId, setSelectedId] = useState(motionItems[0]?.id || null);
  const activeItem = motionItems.find((item) => item.id === selectedId) || motionItems[0];

  return (
    <section id="motion" className="section section--alt">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{t.motion.eyebrow}</span>
          <h2 className="section-title">{t.motion.title}</h2>
          <p className="section-lead">{t.motion.lead}</p>
        </header>

        <div className="motion-stage">
          <div className="motion-canvas" aria-label={activeItem?.title[lang] || t.motion.previewTitle}>
            {activeItem?.videoSrc ? (
              <video
                src={activeItem.videoSrc}
                poster={activeItem.posterSrc || undefined}
                controls
                playsInline
                muted
                className="motion-video"
              />
            ) : (
              <svg
                viewBox="0 0 640 360"
                width="100%"
                height="100%"
                role="img"
                aria-label={activeItem?.title[lang] || t.motion.previewTitle}
              >
                <g className="motion-pulse">
                  <circle cx="320" cy="170" r="102" stroke="#38bdf8" strokeOpacity="0.28" strokeWidth="1.5" fill="none" />
                  <circle cx="320" cy="170" r="68" stroke="#bae6fd" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="8 6" fill="none" />
                  <circle cx="320" cy="170" r="16" fill="#38bdf8" fillOpacity="0.9" />
                </g>
                <line x1="120" y1="170" x2="520" y2="170" stroke="#38bdf8" strokeOpacity="0.2" strokeWidth="1" />
                <text x="320" y="302" textAnchor="middle" fill="#bae6fd" fontSize="13" fontFamily="monospace" letterSpacing="2">
                  {activeItem ? `${activeItem.ratio} · ${activeItem.milestone.toUpperCase()}` : '16:9 MOTION REEL SLOT · M5'}
                </text>
              </svg>
            )}
          </div>

          <div className="motion-stage-info">
            <div className="project-meta">
              <span className="badge badge--placeholder">{activeItem?.milestone || t.motion.previewBadge}</span>
              {!activeItem?.videoSrc && (
                <span className="badge badge--neutral">{t.motion.unavailableBadge}</span>
              )}
            </div>
            <h3>{activeItem ? activeItem.title[lang] : t.motion.previewTitle}</h3>
            <p>{activeItem ? activeItem.description[lang] : t.motion.previewDesc}</p>
            {!activeItem?.videoSrc && (
              <p className="motion-unavailable-note">{t.motion.unavailableNote}</p>
            )}
          </div>
        </div>

        <div className="motion-cards" role="group" aria-label={t.motion.selectLabel}>
          {motionItems.map((item) => {
            const isSelected = activeItem?.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`motion-card motion-card--selectable${isSelected ? ' is-selected' : ''}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedId(item.id)}
              >
                <div className="motion-card-top">
                  <span className="badge badge--neutral">{item.milestone}</span>
                  {isSelected && (
                    <span className="badge badge--ready">{t.motion.selectedBadge}</span>
                  )}
                </div>
                <h3>{item.title[lang]}</h3>
                <p>{item.description[lang]}</p>
                <div className="motion-specs">
                  <div>
                    <span>{t.motion.specDuration}</span>
                    <strong>{item.duration}</strong>
                  </div>
                  <div>
                    <span>{t.motion.specRatio}</span>
                    <strong>{item.ratio}</strong>
                  </div>
                  <div>
                    <span>{t.motion.specTool}</span>
                    <strong>{item.pipeline}</strong>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
