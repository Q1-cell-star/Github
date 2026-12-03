import React, { useState, useRef, useEffect } from 'react';
import { galleryItems } from '../data/portfolioData';
import { PlaceholderArt } from './PlaceholderArt';
import { CloseIcon, EyeIcon } from './Icons';

export function Gallery({ t, lang }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activePlate, setActivePlate] = useState(null);
  const lastTriggerRef = useRef(null);
  const closeBtnRef = useRef(null);

  const filteredPlates =
    selectedCategory === 'all'
      ? galleryItems
      : galleryItems.filter((plate) => plate.category === selectedCategory);

  useEffect(() => {
    if (!activePlate) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (closeBtnRef.current) {
      closeBtnRef.current.focus();
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActivePlate(null);
        if (lastTriggerRef.current) {
          lastTriggerRef.current.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activePlate]);

  const closeInspector = () => {
    setActivePlate(null);
    if (lastTriggerRef.current) {
      lastTriggerRef.current.focus();
    }
  };

  return (
    <section id="gallery" className="section section--alt">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{t.gallery.eyebrow}</span>
          <h2 className="section-title">{t.gallery.title}</h2>
          <p className="section-lead">{t.gallery.lead}</p>
        </header>

        <div className="filter-toolbar">
          <div className="filter-pills" role="group" aria-label={t.gallery.filterLabel}>
            {t.gallery.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`filter-pill${selectedCategory === cat.id ? ' is-active' : ''}`}
                aria-pressed={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {filteredPlates.length === 0 ? (
          <p className="section-lead">{t.gallery.emptyState}</p>
        ) : (
          <div className="gallery-grid">
            {filteredPlates.map((plate, index) => (
              <figure key={plate.id} className="gallery-card">
                <div className="gallery-visual">
                  {plate.imageSrc ? (
                    <img src={plate.imageSrc} alt={plate.title[lang]} className="gallery-img" />
                  ) : (
                    <PlaceholderArt variant={plate.variant} label={plate.title[lang]} />
                  )}
                </div>
                <figcaption className="gallery-caption">
                  <div className="project-meta">
                    <span className="badge badge--placeholder">{plate.milestone}</span>
                    <span className="badge badge--neutral">
                      {t.gallery.inspectPlate} 0{index + 1}
                    </span>
                  </div>
                  <h3>{plate.title[lang]}</h3>
                  <p>
                    <strong className="sr-only">{t.gallery.promptLabel}: </strong>
                    {plate.direction[lang]}
                  </p>
                  <div className="gallery-card-actions">
                    <button
                      type="button"
                      className="btn btn--ghost"
                      onClick={(event) => {
                        lastTriggerRef.current = event.currentTarget;
                        setActivePlate(plate);
                      }}
                    >
                      <EyeIcon />
                      <span>{t.gallery.inspectAction}</span>
                    </button>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>

      {activePlate && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeInspector();
            }
          }}
        >
          <div
            className="modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-inspector-title"
          >
            <div className="modal-header">
              <div>
                <div className="project-meta">
                  <span className="badge badge--placeholder">{activePlate.milestone}</span>
                  <span className="badge badge--neutral">
                    {t.gallery.aspectLabel}: {activePlate.aspect}
                  </span>
                </div>
                <h3 id="gallery-inspector-title" className="project-title">
                  {activePlate.title[lang]}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="modal-close"
                onClick={closeInspector}
                aria-label={t.gallery.closeInspector}
              >
                <CloseIcon />
              </button>
            </div>

            <div className="modal-art">
              {activePlate.imageSrc ? (
                <img src={activePlate.imageSrc} alt={activePlate.title[lang]} className="gallery-img" />
              ) : (
                <PlaceholderArt variant={activePlate.variant} label={activePlate.title[lang]} />
              )}
            </div>

            <div className="modal-section">
              <h4>{t.gallery.promptLabel}</h4>
              <p>{activePlate.direction[lang]}</p>
            </div>

            {!activePlate.imageSrc && (
              <p className="modal-note">{t.gallery.statusPending}</p>
            )}

            <div className="modal-actions">
              <button type="button" className="btn btn--secondary" onClick={closeInspector}>
                {t.gallery.closeInspector}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
