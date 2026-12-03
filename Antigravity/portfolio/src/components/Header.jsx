import React, { useState, useEffect, useRef } from 'react';
import { siteConfig } from '../data/siteConfig';
import { CloseIcon, GlobeIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';

export function Header({
  t,
  lang,
  onToggleLanguage,
  theme,
  onToggleTheme,
  musicEnabled,
  musicStatus,
  onToggleMusic,
  musicToggleRef,
  activeSection
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setMoreOpen(false);
      }
    };
    const onPointerDown = (event) => {
      if (moreRef.current && !moreRef.current.contains(event.target)) {
        setMoreOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onPointerDown);
    };
  }, []);

  const allNavItems = siteConfig.sections.map((id) => ({
    id,
    label: t.nav[id]
  }));

  const primaryNavItems = siteConfig.primaryNavSections.map((id) => ({
    id,
    label: t.nav[id]
  }));

  const moreNavItems = siteConfig.moreNavSections.map((id) => ({
    id,
    label: t.nav[id]
  }));

  const isMoreActive = siteConfig.moreNavSections.includes(activeSection);

  const musicLabel = !musicEnabled
    ? t.controls.musicOff
    : musicStatus === 'awaiting-interaction'
      ? t.controls.musicWaiting
      : t.controls.musicOn;

  const musicStateClass = !musicEnabled
    ? ''
    : musicStatus === 'awaiting-interaction'
      ? 'is-waiting'
      : 'is-playing';

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          href="#home"
          className="brand"
          onClick={() => {
            setMenuOpen(false);
            setMoreOpen(false);
          }}
        >
          <span className="brand-dot" aria-hidden="true" />
          <span>{siteConfig.brandMark}</span>
        </a>

        <nav className="nav-desktop" aria-label="Primary">
          {primaryNavItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link${activeSection === item.id ? ' is-active' : ''}`}
              aria-current={activeSection === item.id ? 'page' : undefined}
              onClick={() => setMoreOpen(false)}
            >
              {item.label}
            </a>
          ))}

          <div className="nav-more-wrap" ref={moreRef}>
            <button
              type="button"
              className={`nav-link nav-more-btn${isMoreActive ? ' is-active' : ''}`}
              aria-expanded={moreOpen}
              aria-haspopup="true"
              onClick={() => setMoreOpen((prev) => !prev)}
            >
              <span>{t.nav.moreMenu}</span>
              <span className="nav-more-caret" aria-hidden="true">▾</span>
            </button>

            {moreOpen && (
              <div className="nav-dropdown" role="menu">
                {moreNavItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    role="menuitem"
                    className={`nav-dropdown-link${activeSection === item.id ? ' is-active' : ''}`}
                    aria-current={activeSection === item.id ? 'page' : undefined}
                    onClick={() => setMoreOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="header-controls">
          <button
            ref={musicToggleRef}
            type="button"
            className={`control-pill control-pill--music ${musicStateClass}`}
            onClick={onToggleMusic}
            aria-pressed={musicEnabled}
            aria-label={t.controls.musicToggleAria}
            title={
              musicStatus === 'awaiting-interaction' && musicEnabled
                ? t.controls.musicWaitingTitle
                : musicLabel
            }
          >
            <span className="music-bars" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>{musicLabel}</span>
          </button>

          <button
            type="button"
            className="control-pill"
            onClick={onToggleLanguage}
            aria-label={t.controls.languageLabel}
            title={t.controls.languageLabel}
          >
            <GlobeIcon />
            <span>{lang === 'en' ? 'EN · KO' : 'KO · EN'}</span>
          </button>

          <button
            type="button"
            className="control-pill control-pill--icon"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? t.controls.themeToDark : t.controls.themeToLight}
            title={theme === 'light' ? t.controls.themeToDark : t.controls.themeToLight}
          >
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
          </button>

          <button
            type="button"
            className="control-pill control-pill--icon menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation-drawer"
        className={`mobile-drawer${menuOpen ? ' is-open' : ''}`}
        hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          <ul className="mobile-nav-list">
            {allNavItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`nav-link${activeSection === item.id ? ' is-active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
