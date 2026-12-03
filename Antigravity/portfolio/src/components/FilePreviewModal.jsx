import React, { useEffect, useRef, useState } from 'react';
import { getFileCapability } from '../data/resourceCatalog';
import { CloseIcon, DownloadIcon, FileTypeIcon } from './Icons';

function parseCsvRows(text, maxRows = 60) {
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const next = text[i + 1];

    if (ch === '"') {
      if (inQuotes && next === '"') {
        cell += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      row.push(cell);
      cell = '';
    } else if ((ch === '\n' || ch === '\r') && !inQuotes) {
      if (ch === '\r' && next === '\n') {
        i += 1;
      }
      row.push(cell);
      if (row.some((value) => value.length > 0)) {
        rows.push(row);
      }
      row = [];
      cell = '';
      if (rows.length >= maxRows) {
        break;
      }
    } else {
      cell += ch;
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    if (row.some((value) => value.length > 0)) {
      rows.push(row);
    }
  }

  return rows;
}

export function FilePreviewModal({ resource, t, lang, onClose }) {
  const closeBtnRef = useRef(null);
  const [textContent, setTextContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const capability = getFileCapability(resource?.extension);
  const isTextLike =
    capability.previewMode === 'markdown' ||
    capability.previewMode === 'csv' ||
    capability.previewMode === 'text' ||
    capability.previewMode === 'notebook';

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (closeBtnRef.current) {
      closeBtnRef.current.focus();
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    if (!resource?.href || !isTextLike) {
      setTextContent('');
      setLoading(false);
      setError(false);
      return undefined;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(false);

    fetch(resource.href, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        return res.text();
      })
      .then((content) => {
        setTextContent(content);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(true);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [resource, isTextLike]);

  if (!resource) {
    return null;
  }

  const title = resource.title?.[lang] || resource.title?.en || resource.filename;
  const csvRows = capability.previewMode === 'csv' && textContent ? parseCsvRows(textContent) : [];
  let notebookCells = null;
  if (capability.previewMode === 'notebook' && textContent) {
    try {
      const parsed = JSON.parse(textContent);
      if (Array.isArray(parsed?.cells)) {
        notebookCells = parsed.cells;
      }
    } catch {
      notebookCells = null;
    }
  }

  return (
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
        aria-labelledby="file-preview-modal-title"
      >
        <div className="modal-header">
          <div className="preview-modal-heading">
            <div className="project-meta">
              <span className="archive-format">{resource.format}</span>
              <span className="badge badge--neutral">{resource.milestone}</span>
              {resource.size && <span className="badge badge--neutral">{resource.size}</span>}
            </div>
            <h3 id="file-preview-modal-title" className="project-title">
              {title}
            </h3>
            {resource.filename && <code className="resource-filename">{resource.filename}</code>}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label={t.resources.closePreview}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="preview-stage">
          {loading ? (
            <p className="preview-status-msg">{t.resources.loadingPreview}</p>
          ) : error ? (
            <div className="preview-fallback">
              <FileTypeIcon type={capability.iconType} size={28} />
              <p>{t.resources.previewError}</p>
            </div>
          ) : capability.previewMode === 'csv' ? (
            csvRows.length > 0 ? (
              <div className="csv-table-wrap">
                <table className="csv-preview-table">
                  <thead>
                    <tr>
                      {csvRows[0].map((col, idx) => (
                        <th key={`h-${idx}`}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {csvRows.slice(1).map((row, rIdx) => (
                      <tr key={`r-${rIdx}`}>
                        {row.map((cell, cIdx) => (
                          <td key={`c-${rIdx}-${cIdx}`}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="preview-status-msg">{t.resources.emptyPreview}</p>
            )
          ) : capability.previewMode === 'notebook' ? (
            notebookCells ? (
              <div className="notebook-preview-list">
                {notebookCells.map((cell, idx) => {
                  const sourceText = Array.isArray(cell.source)
                    ? cell.source.join('')
                    : String(cell.source || '');
                  return (
                    <div
                      key={`nb-${idx}`}
                      className={`notebook-cell notebook-cell--${cell.cell_type === 'code' ? 'code' : 'markdown'}`}
                    >
                      <span className="notebook-cell-label">
                        {cell.cell_type === 'code'
                          ? `Code [${cell.execution_count ?? idx + 1}]`
                          : 'Markdown'}
                      </span>
                      <pre className="notebook-cell-source">{sourceText}</pre>
                    </div>
                  );
                })}
              </div>
            ) : (
              <pre className="text-preview-pre">{textContent}</pre>
            )
          ) : capability.previewMode === 'markdown' || capability.previewMode === 'text' ? (
            <pre className="text-preview-pre">{textContent}</pre>
          ) : capability.previewMode === 'pdf' ? (
            <iframe
              src={resource.href}
              title={title}
              className="pdf-preview-frame"
            />
          ) : capability.previewMode === 'image' ? (
            <div className="media-preview-box">
              <img src={resource.href} alt={title} className="media-preview-img" />
            </div>
          ) : capability.previewMode === 'video' ? (
            <div className="media-preview-box">
              <video src={resource.href} controls playsInline className="media-preview-video" />
            </div>
          ) : capability.previewMode === 'audio' ? (
            <div className="media-preview-box">
              <audio src={resource.href} controls className="media-preview-audio" />
            </div>
          ) : (
            <div className="preview-fallback">
              <FileTypeIcon type={capability.iconType} size={28} />
              <p>{capability.note[lang]}</p>
            </div>
          )}
        </div>

        <div className="modal-actions">
          {resource.available && resource.href && (
            <a
              href={resource.href}
              download={resource.filename || true}
              className="btn btn--primary"
            >
              <DownloadIcon />
              <span>{t.resources.downloadBtn}</span>
            </a>
          )}
          <button type="button" className="btn btn--secondary" onClick={onClose}>
            {t.resources.closePreview}
          </button>
        </div>
      </div>
    </div>
  );
}
