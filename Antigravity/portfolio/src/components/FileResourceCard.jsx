import React from 'react';
import { getFileCapability } from '../data/resourceCatalog';
import { DownloadIcon, EyeIcon, FileTypeIcon, FolderIcon, LockIcon } from './Icons';

export function FileResourceCard({
  resource,
  t,
  lang,
  onPreview,
  showVisibility = false,
  compact = false
}) {
  const capability = getFileCapability(resource.extension);
  const title = resource.title?.[lang] || resource.title?.en || resource.filename;
  const description = resource.description?.[lang] || resource.description?.en || '';
  const purpose = resource.purpose?.[lang] || resource.purpose?.en || '';
  const canPreview = Boolean(
    resource.available && resource.href && capability.supportsBrowserPreview && onPreview
  );
  const canDownload = Boolean(resource.available && resource.href);
  const folderPath = resource.subfolder
    ? `${resource.folder}/${resource.subfolder}`
    : resource.folder;

  return (
    <article className={`resource-card${compact ? ' resource-card--compact' : ''}`}>
      <div className="resource-card-main">
        <div className="resource-icon-box" aria-hidden="true">
          <FileTypeIcon type={capability.iconType} size={compact ? 18 : 20} />
        </div>

        <div className="resource-card-body">
          <div className="resource-meta-row">
            <span className="archive-format">{resource.format || 'FILE'}</span>
            <span className={`badge ${resource.available ? 'badge--ready' : 'badge--neutral'}`}>
              {resource.available ? t.resources.readyBadge : t.resources.reservedBadge}
            </span>
            <span className="badge badge--neutral">{resource.milestone}</span>
            {showVisibility && (
              <span
                className={`badge ${
                  resource.visibility === 'public' ? 'badge--ready' : 'badge--placeholder'
                }`}
              >
                {resource.visibility === 'private' ? <LockIcon size={12} /> : null}
                <span>
                  {resource.visibility === 'public'
                    ? t.resources.publicLabel
                    : t.resources.privateLabel}
                </span>
              </span>
            )}
          </div>

          <h3 className="resource-title">{title}</h3>

          {resource.filename && (
            <div className="resource-filename-row">
              <code className="resource-filename">{resource.filename}</code>
              {resource.size && <span className="resource-meta-sep">· {resource.size}</span>}
              {resource.date && <span className="resource-meta-sep">· {resource.date}</span>}
              {folderPath && !compact && (
                <span className="resource-folder">
                  <FolderIcon size={13} />
                  <span>{folderPath}</span>
                </span>
              )}
            </div>
          )}

          {description && <p className="resource-desc">{description}</p>}
          {purpose && !compact && (
            <p className="resource-purpose">
              <strong>{t.resources.purposeLabel}:</strong> {purpose}
            </p>
          )}
          {resource.available && !capability.supportsBrowserPreview && (
            <p className="resource-capability-note">{capability.note[lang]}</p>
          )}
        </div>
      </div>

      <div className="resource-actions">
        {canPreview && (
          <button
            type="button"
            className="btn btn--ghost resource-preview-btn"
            onClick={(event) => onPreview(resource, event)}
          >
            <EyeIcon />
            <span>{t.resources.previewBtn}</span>
          </button>
        )}

        {canDownload ? (
          <a
            href={resource.href}
            download={resource.filename || true}
            className="btn btn--secondary"
          >
            <DownloadIcon />
            <span>
              {t.resources.downloadBtn}
              {resource.size && resource.size !== 'TBD' ? ` (${resource.size})` : ''}
            </span>
          </a>
        ) : (
          <span className="resource-unavailable-label" aria-disabled="true">
            {t.resources.unavailableAction}
          </span>
        )}
      </div>
    </article>
  );
}
