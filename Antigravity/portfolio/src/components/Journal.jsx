import React, { useEffect, useRef, useState } from 'react';
import { journalEntries } from '../data/portfolioData';
import { ArrowRightIcon, CloseIcon } from './Icons';

export function Journal({ t, lang }) {
  const [activeEntry, setActiveEntry] = useState(null);
  const lastTriggerRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!activeEntry) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (closeBtnRef.current) {
      closeBtnRef.current.focus();
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveEntry(null);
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
  }, [activeEntry]);

  const handleClose = () => {
    setActiveEntry(null);
    if (lastTriggerRef.current) {
      lastTriggerRef.current.focus();
    }
  };

  return (
    <section id="journal" className="section">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{t.journal.eyebrow}</span>
          <h2 className="section-title">{t.journal.title}</h2>
          <p className="section-lead">{t.journal.lead}</p>
        </header>

        <div className="journal-grid">
          {journalEntries.map((entry) => (
            <article key={entry.id} className="card journal-card">
              <div className="project-meta">
                <span className="badge badge--placeholder">{entry.tag[lang]}</span>
                <span className="badge badge--neutral">{entry.date}</span>
              </div>
              <h3 className="journal-title">{entry.title[lang]}</h3>
              <p className="journal-excerpt">{entry.excerpt[lang]}</p>
              <div className="journal-footer">
                <span className="journal-readtime">{entry.readTime[lang]}</span>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={(event) => {
                    lastTriggerRef.current = event.currentTarget;
                    setActiveEntry(entry);
                  }}
                >
                  <span>{t.journal.readMoreBtn}</span>
                  <ArrowRightIcon />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeEntry && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              handleClose();
            }
          }}
        >
          <div
            className="modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="journal-modal-title"
          >
            <div className="modal-header">
              <div>
                <div className="project-meta">
                  <span className="badge badge--placeholder">{activeEntry.tag[lang]}</span>
                  <span className="badge badge--neutral">{activeEntry.date}</span>
                  <span className="badge badge--neutral">{activeEntry.readTime[lang]}</span>
                </div>
                <h3 id="journal-modal-title" className="project-title">
                  {activeEntry.title[lang]}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="modal-close"
                onClick={handleClose}
                aria-label={t.journal.closeBtn}
              >
                <CloseIcon />
              </button>
            </div>

            <div className="journal-modal-body">
              {activeEntry.body[lang].map((paragraph, idx) => (
                <p key={`${activeEntry.id}-p-${idx}`}>{paragraph}</p>
              ))}
            </div>

            <p className="modal-note">{t.journal.placeholderNotice}</p>

            <div className="modal-actions">
              <button type="button" className="btn btn--secondary" onClick={handleClose}>
                {t.journal.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
