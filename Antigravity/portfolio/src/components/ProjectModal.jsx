import React, { useEffect, useRef, useState } from 'react';
import { galleryItems } from '../data/portfolioData';
import { getResourcesForProject } from '../data/resourceCatalog';
import { isPlaceholderLink } from '../data/siteConfig';
import { ArrowRightIcon, CloseIcon } from './Icons';
import { PlaceholderArt } from './PlaceholderArt';
import { FileResourceCard } from './FileResourceCard';
import { FilePreviewModal } from './FilePreviewModal';

export function ProjectModal({ project, categoryLabel, t, lang, onClose }) {
  const closeButtonRef = useRef(null);
  const [previewResource, setPreviewResource] = useState(null);
  const relatedResources = getResourcesForProject(project.id);
  const linkedPlates = Array.isArray(project.galleryPlateIds)
    ? galleryItems.filter((plate) => project.galleryPlateIds.includes(plate.id))
    : [];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (closeButtonRef.current) {
      closeButtonRef.current.focus();
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !previewResource) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, previewResource]);

  return (
    <>
      <div
        className="modal-backdrop"
        role="presentation"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            onClose();
          }
        }}
      >
        <div
          className="modal-dialog modal-dialog--wide"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="modal-header">
            <div>
              <div className="project-meta">
                <span className="badge badge--placeholder">{categoryLabel}</span>
                <span className="badge badge--neutral">{project.milestone}</span>
                <span className="badge badge--neutral">{project.year}</span>
              </div>
              <h3 id="project-modal-title" className="project-title">
                {project.title[lang]}
              </h3>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label={t.projects.modal.close}
            >
              <CloseIcon />
            </button>
          </div>

          <div className="modal-art">
            <PlaceholderArt variant={project.artVariant} label={project.title[lang]} />
          </div>

          <div className="modal-detail-grid">
            <div className="modal-section">
              <h4>{t.projects.modal.overview}</h4>
              <p>{project.overview[lang]}</p>
            </div>

            {project.backgroundObjectives && (
              <div className="modal-section">
                <h4>{t.projects.modal.background}</h4>
                <p>{project.backgroundObjectives[lang]}</p>
              </div>
            )}

            <div className="modal-section">
              <h4>{t.projects.modal.methodology}</h4>
              <p>{project.pipeline[lang]}</p>
            </div>

            {project.roleContribution && (
              <div className="modal-section">
                <h4>{t.projects.modal.role}</h4>
                <p>{project.roleContribution[lang]}</p>
              </div>
            )}

            {project.results && (
              <div className="modal-section">
                <h4>{t.projects.modal.results}</h4>
                <p>{project.results[lang]}</p>
              </div>
            )}

            {project.lessonsLearned && (
              <div className="modal-section">
                <h4>{t.projects.modal.lessons}</h4>
                <p>{project.lessonsLearned[lang]}</p>
              </div>
            )}
          </div>

          {Array.isArray(project.tools) && project.tools.length > 0 && (
            <div className="modal-section">
              <h4>{t.projects.modal.tools}</h4>
              <div className="modal-tools-row">
                {project.tools.map((tool) => (
                  <span key={tool} className="badge badge--neutral">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="modal-section">
            <h4>{t.projects.modal.deliverables}</h4>
            <ul className="modal-list">
              {project.deliverables[lang].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {linkedPlates.length > 0 && (
            <div className="modal-section">
              <h4>{t.projects.modal.gallery}</h4>
              <div className="modal-gallery-strip">
                {linkedPlates.map((plate) => (
                  <figure key={plate.id} className="modal-gallery-item">
                    <div className="modal-gallery-thumb">
                      {plate.imageSrc ? (
                        <img src={plate.imageSrc} alt={plate.title[lang]} className="gallery-img" />
                      ) : (
                        <PlaceholderArt variant={plate.variant} label={plate.title[lang]} />
                      )}
                    </div>
                    <figcaption>{plate.title[lang]}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          <div className="modal-section">
            <h4>{t.projects.modal.resourcesHeading}</h4>
            {relatedResources.length === 0 ? (
              <p className="modal-empty-resources">{t.projects.modal.noResources}</p>
            ) : (
              <div className="modal-resources-list">
                {relatedResources.map((resource) => (
                  <FileResourceCard
                    key={resource.id}
                    resource={resource}
                    t={t}
                    lang={lang}
                    compact
                    onPreview={(item) => setPreviewResource(item)}
                  />
                ))}
              </div>
            )}
          </div>

          {Array.isArray(project.references) && project.references.length > 0 && (
            <div className="modal-section">
              <h4>{t.projects.modal.references}</h4>
              <div className="modal-refs-list">
                {project.references.map((ref) =>
                  !ref.isInternal && isPlaceholderLink(ref.href) ? (
                    <span key={ref.href} className="badge badge--neutral">
                      {ref.label[lang]}
                    </span>
                  ) : (
                    <a
                      key={ref.href}
                      href={ref.href}
                      className="btn btn--ghost"
                      target={ref.isInternal ? undefined : '_blank'}
                      rel={ref.isInternal ? undefined : 'noopener noreferrer'}
                      onClick={ref.isInternal ? onClose : undefined}
                    >
                      <span>{ref.label[lang]}</span>
                      <ArrowRightIcon />
                    </a>
                  )
                )}
              </div>
            </div>
          )}

          <p className="modal-note">{t.projects.modal.statusNote}</p>

          <div className="modal-actions">
            <a href="#archive" className="btn btn--primary" onClick={onClose}>
              {t.projects.modal.downloadAction}
            </a>
            <button type="button" className="btn btn--secondary" onClick={onClose}>
              {t.projects.modal.close}
            </button>
          </div>
        </div>
      </div>

      {previewResource && (
        <FilePreviewModal
          resource={previewResource}
          t={t}
          lang={lang}
          onClose={() => setPreviewResource(null)}
        />
      )}
    </>
  );
}
