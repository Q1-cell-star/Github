import React, { useMemo, useRef, useState } from 'react';
import { getPublicResources } from '../data/resourceCatalog';
import { CheckIcon, SearchIcon } from './Icons';
import { FileResourceCard } from './FileResourceCard';
import { FilePreviewModal } from './FilePreviewModal';

export function Archive({ t, lang }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [previewResource, setPreviewResource] = useState(null);
  const lastTriggerRef = useRef(null);

  const publicResources = useMemo(() => getPublicResources(), []);

  const filteredResources = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = publicResources.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (!query) return true;
      const haystack = [
        item.title?.[lang],
        item.title?.en,
        item.filename,
        item.format,
        item.folder,
        item.subfolder,
        item.description?.[lang],
        item.milestone
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });

    if (sortBy === 'default') return matched;

    return [...matched].sort((a, b) => {
      if (sortBy === 'ready') {
        return Number(b.available) - Number(a.available);
      }
      if (sortBy === 'title') {
        const aTitle = a.title?.[lang] || a.filename || '';
        const bTitle = b.title?.[lang] || b.filename || '';
        return aTitle.localeCompare(bTitle);
      }
      if (sortBy === 'format') {
        return (a.format || '').localeCompare(b.format || '');
      }
      if (sortBy === 'date') {
        return (b.date || '').localeCompare(a.date || '');
      }
      return 0;
    });
  }, [publicResources, searchQuery, selectedCategory, sortBy, lang]);

  const handleOpenPreview = (resource, event) => {
    lastTriggerRef.current = event?.currentTarget || null;
    setPreviewResource(resource);
  };

  const handleClosePreview = () => {
    setPreviewResource(null);
    if (lastTriggerRef.current) {
      lastTriggerRef.current.focus();
    }
  };

  return (
    <section id="archive" className="section section--alt">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{t.archive.eyebrow}</span>
          <h2 className="section-title">{t.archive.title}</h2>
          <p className="section-lead">{t.archive.lead}</p>
        </header>

        <div className="archive-controls">
          <div className="archive-search-row">
            <label className="archive-search-box" aria-label={t.archive.searchLabel}>
              <SearchIcon />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={t.archive.searchPlaceholder}
                aria-label={t.archive.searchLabel}
              />
            </label>

            <label className="archive-sort-box">
              <span className="sr-only">{t.archive.sortLabel}</span>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                aria-label={t.archive.sortLabel}
              >
                {t.archive.sortOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="filter-toolbar">
            <div className="filter-pills" role="group" aria-label={t.archive.categoryLabel}>
              {t.archive.categories.map((cat) => (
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
            <span className="filter-count" aria-live="polite">
              {filteredResources.length} {t.archive.countSuffix}
            </span>
          </div>
        </div>

        <div className="archive-layout">
          <div className="archive-list">
            {filteredResources.length === 0 ? (
              <p className="archive-empty">{t.archive.emptyState}</p>
            ) : (
              filteredResources.map((resource) => (
                <FileResourceCard
                  key={resource.id}
                  resource={resource}
                  t={t}
                  lang={lang}
                  onPreview={handleOpenPreview}
                />
              ))
            )}
          </div>

          <aside className="ebook-slot-card">
            <span className="badge badge--placeholder">{t.archive.ebookBadge}</span>
            <h3>{t.archive.ebookTitle}</h3>
            <p>{t.archive.ebookDesc}</p>
            <ul className="ebook-spec-list">
              {t.archive.ebookSpecs.map((spec) => (
                <li key={spec}>
                  <CheckIcon />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
            <a href="#projects" className="btn btn--primary">
              {t.archive.ebookBtn}
            </a>
          </aside>
        </div>
      </div>

      {previewResource && (
        <FilePreviewModal
          resource={previewResource}
          t={t}
          lang={lang}
          onClose={handleClosePreview}
        />
      )}
    </section>
  );
}
