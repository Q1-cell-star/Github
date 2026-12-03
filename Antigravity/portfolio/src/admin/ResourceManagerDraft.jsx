import React, { useMemo, useState } from 'react';
import { portfolioProjects } from '../data/portfolioData';
import { resourceCatalog } from '../data/resourceCatalog';
import {
  createResourceDraftFromFile,
  STORAGE_BOUNDARY_SPEC,
  validateResourceMetadata
} from '../integrations/storageBoundary';
import { FileResourceCard } from '../components/FileResourceCard';
import { FilePreviewModal } from '../components/FilePreviewModal';

/**
 * Isolated local-only Admin Metadata & Upload Draft Workspace (DEV ONLY).
 * Not linked or rendered on public production builds.
 */
export default function ResourceManagerDraft({ t, lang }) {
  const [items, setItems] = useState(resourceCatalog);
  const [selectedId, setSelectedId] = useState(resourceCatalog[0]?.id || null);
  const [search, setSearch] = useState('');
  const [visibilityFilter, setVisibilityFilter] = useState('all');
  const [previewItem, setPreviewItem] = useState(null);
  const [exportedJson, setExportedJson] = useState('');

  const selectedItem = items.find((item) => item.id === selectedId) || null;

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (visibilityFilter !== 'all' && item.visibility !== visibilityFilter) {
        return false;
      }
      if (!q) return true;
      return [
        item.filename,
        item.title?.en,
        item.title?.ko,
        item.folder,
        item.subfolder,
        item.category
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [items, search, visibilityFilter]);

  const handleFileUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const draft = createResourceDraftFromFile(file);
    setItems((prev) => [draft, ...prev]);
    setSelectedId(draft.id);
    event.target.value = '';
  };

  const handleReplaceFile = (event) => {
    const file = event.target.files?.[0];
    if (!file || !selectedItem) return;
    const replacement = createResourceDraftFromFile(file, {
      folder: selectedItem.folder,
      subfolder: selectedItem.subfolder,
      category: selectedItem.category,
      milestone: selectedItem.milestone,
      projectIds: selectedItem.projectIds,
      titleEn: selectedItem.title?.en,
      titleKo: selectedItem.title?.ko,
      descriptionEn: selectedItem.description?.en,
      descriptionKo: selectedItem.description?.ko,
      purposeEn: selectedItem.purpose?.en,
      purposeKo: selectedItem.purpose?.ko
    });

    setItems((prev) =>
      prev.map((item) =>
        item.id === selectedItem.id
          ? {
              ...replacement,
              id: selectedItem.id,
              visibility: selectedItem.visibility
            }
          : item
      )
    );
    event.target.value = '';
  };

  const updateSelected = (updater) => {
    if (!selectedItem) return;
    setItems((prev) =>
      prev.map((item) => (item.id === selectedItem.id ? updater(item) : item))
    );
  };

  const toggleProjectAssociation = (projectId) => {
    updateSelected((item) => {
      const current = Array.isArray(item.projectIds) ? item.projectIds : [];
      const next = current.includes(projectId)
        ? current.filter((id) => id !== projectId)
        : [...current, projectId];
      return { ...item, projectIds: next };
    });
  };

  const handleDelete = (id) => {
    setItems((prev) => {
      const next = prev.filter((item) => item.id !== id);
      if (selectedId === id) {
        setSelectedId(next[0]?.id || null);
      }
      return next;
    });
  };

  const handleExportMetadata = () => {
    const serializable = items.map((item) => ({
      ...item,
      href: item.isLocalSessionDraft ? null : item.href,
      available: item.isLocalSessionDraft ? false : item.available
    }));
    setExportedJson(JSON.stringify(serializable, null, 2));
  };

  const validation = selectedItem ? validateResourceMetadata(selectedItem) : null;

  return (
    <section className="section admin-draft-shell" aria-label="Local Admin Resource Draft">
      <div className="container">
        <div className="admin-warning-banner" role="alert">
          <strong>Local Draft Preparation Only (Dev Mode)</strong>
          <p>
            Static frontend builds cannot permanently store uploaded files online or enforce
            authentication. Uploaded files use temporary browser memory URLs only. Connect{' '}
            <code>{STORAGE_BOUNDARY_SPEC.provider}</code> via{' '}
            <code>src/integrations/storageBoundary.js</code> before enabling production uploads.
          </p>
        </div>

        <div className="admin-toolbar">
          <div>
            <h2>Resource Catalog Draft Workspace</h2>
            <p className="section-lead">
              Prepare metadata, folder organization, visibility, and project associations.
            </p>
          </div>
          <div className="admin-toolbar-actions">
            <label className="btn btn--primary">
              <span>+ Attach Local File</span>
              <input
                type="file"
                onChange={handleFileUpload}
                className="sr-only"
              />
            </label>
            <button type="button" className="btn btn--secondary" onClick={handleExportMetadata}>
              Export Metadata JSON
            </button>
          </div>
        </div>

        <div className="admin-grid">
          <div className="admin-list-col">
            <div className="admin-filters">
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search draft resources..."
                className="admin-input"
              />
              <select
                value={visibilityFilter}
                onChange={(e) => setVisibilityFilter(e.target.value)}
                className="admin-input"
              >
                <option value="all">All Visibility</option>
                <option value="public">Public Only</option>
                <option value="private">Private Only</option>
              </select>
            </div>

            <div className="admin-cards-stack">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className={`admin-item-wrap${selectedId === item.id ? ' is-selected' : ''}`}
                >
                  <FileResourceCard
                    resource={item}
                    t={t}
                    lang={lang}
                    showVisibility
                    compact
                    onPreview={(res) => setPreviewItem(res)}
                  />
                  <div className="admin-item-footer">
                    <button
                      type="button"
                      className="btn btn--ghost"
                      onClick={() => setSelectedId(item.id)}
                    >
                      Edit Metadata
                    </button>
                    <button
                      type="button"
                      className="btn btn--ghost"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete Draft
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="admin-editor-col">
            {selectedItem ? (
              <div className="card admin-editor-card">
                <h3>Edit Resource Metadata</h3>
                {validation && !validation.valid && (
                  <p className="admin-validation-error">{validation.errors.join(' ')}</p>
                )}

                <div className="admin-form-grid">
                  <label className="admin-field">
                    <span>Title (EN)</span>
                    <input
                      type="text"
                      value={selectedItem.title?.en || ''}
                      onChange={(e) =>
                        updateSelected((item) => ({
                          ...item,
                          title: { ...item.title, en: e.target.value }
                        }))
                      }
                      className="admin-input"
                    />
                  </label>

                  <label className="admin-field">
                    <span>Title (KO)</span>
                    <input
                      type="text"
                      value={selectedItem.title?.ko || ''}
                      onChange={(e) =>
                        updateSelected((item) => ({
                          ...item,
                          title: { ...item.title, ko: e.target.value }
                        }))
                      }
                      className="admin-input"
                    />
                  </label>

                  <label className="admin-field">
                    <span>Folder</span>
                    <input
                      type="text"
                      value={selectedItem.folder || ''}
                      onChange={(e) =>
                        updateSelected((item) => ({ ...item, folder: e.target.value }))
                      }
                      className="admin-input"
                    />
                  </label>

                  <label className="admin-field">
                    <span>Subfolder</span>
                    <input
                      type="text"
                      value={selectedItem.subfolder || ''}
                      onChange={(e) =>
                        updateSelected((item) => ({ ...item, subfolder: e.target.value }))
                      }
                      className="admin-input"
                    />
                  </label>

                  <label className="admin-field">
                    <span>Category</span>
                    <select
                      value={selectedItem.category || 'overview'}
                      onChange={(e) =>
                        updateSelected((item) => ({ ...item, category: e.target.value }))
                      }
                      className="admin-input"
                    >
                      <option value="overview">Foundation</option>
                      <option value="dataset">Datasets</option>
                      <option value="research">Research & Slides</option>
                      <option value="visual">Visual & Media</option>
                    </select>
                  </label>

                  <label className="admin-field">
                    <span>Visibility</span>
                    <select
                      value={selectedItem.visibility}
                      onChange={(e) =>
                        updateSelected((item) => ({ ...item, visibility: e.target.value }))
                      }
                      className="admin-input"
                    >
                      <option value="private">Private (Hidden from public)</option>
                      <option value="public">Public (Visible in Archive & Projects)</option>
                    </select>
                  </label>

                  <label className="admin-field admin-field--full">
                    <span>Description (EN)</span>
                    <textarea
                      rows={2}
                      value={selectedItem.description?.en || ''}
                      onChange={(e) =>
                        updateSelected((item) => ({
                          ...item,
                          description: { ...item.description, en: e.target.value }
                        }))
                      }
                      className="admin-input"
                    />
                  </label>

                  <label className="admin-field admin-field--full">
                    <span>Description (KO)</span>
                    <textarea
                      rows={2}
                      value={selectedItem.description?.ko || ''}
                      onChange={(e) =>
                        updateSelected((item) => ({
                          ...item,
                          description: { ...item.description, ko: e.target.value }
                        }))
                      }
                      className="admin-input"
                    />
                  </label>
                </div>

                <div className="admin-projects-assoc">
                  <span className="admin-field-label">Associated Projects</span>
                  <div className="admin-checkbox-list">
                    {portfolioProjects.map((proj) => (
                      <label key={proj.id} className="admin-checkbox-row">
                        <input
                          type="checkbox"
                          checked={selectedItem.projectIds?.includes(proj.id) || false}
                          onChange={() => toggleProjectAssociation(proj.id)}
                        />
                        <span>{proj.title[lang] || proj.id}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="admin-replace-row">
                  <label className="btn btn--secondary">
                    <span>Replace Attached File</span>
                    <input type="file" onChange={handleReplaceFile} className="sr-only" />
                  </label>
                </div>
              </div>
            ) : null}

            {exportedJson && (
              <div className="card admin-export-card">
                <h4>Exported Metadata JSON</h4>
                <pre className="text-preview-pre">{exportedJson}</pre>
              </div>
            )}
          </div>
        </div>
      </div>

      {previewItem && (
        <FilePreviewModal
          resource={previewItem}
          t={t}
          lang={lang}
          onClose={() => setPreviewItem(null)}
        />
      )}
    </section>
  );
}
