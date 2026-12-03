import React from 'react';
import { siteConfig } from '../data/siteConfig';

export function Footer({ t, lang }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong>{siteConfig.studentPlaceholder.name[lang]}</strong> · {t.footer.builtWith}
        </div>
        <nav className="footer-nav" aria-label="Footer quick links">
          {['home', 'projects', 'research', 'archive', 'journal', 'contact'].map((id) => (
            <a key={id} href={`#${id}`} className="footer-nav-link">
              {t.nav[id]}
            </a>
          ))}
        </nav>
        <div>{t.footer.placeholderReminder}</div>
      </div>
    </footer>
  );
}
